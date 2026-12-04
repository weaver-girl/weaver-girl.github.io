import { useMemo, useState } from "react";
import { Input, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { CategoryMap } from "../components/CategoryMap";
import { PageHero } from "../components/PageHero";
import { PluginJar } from "../components/PluginJar";
import { Reveal } from "../components/Reveal";
import {
  allPlugins,
  pluginGroups,
  pluginHighlights,
  runtimeCapabilities,
  type PluginRow,
} from "../data/content";

const COLUMNS: ColumnsType<PluginRow> = [
  {
    title: "插件",
    dataIndex: "name",
    width: 170,
    render: (name: string, row) => (
      <>
        <code className="plugin-code">{name}</code>
        {row.runtimeName && (
          // The module name and the name the agent answers to differ for these three,
          // and every config hint below is keyed by the runtime name.
          <span className="plugin-alias">配置名 {row.runtimeName}</span>
        )}
      </>
    ),
  },
  { title: "拦截目标", dataIndex: "target", width: 200 },
  {
    title: "常用配置",
    dataIndex: "config",
    render: (config: string) => <span className="plugin-config">{config}</span>,
  },
];

export function PluginsPage() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("all");

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const names = group === "all" ? allPlugins : (pluginGroups.find((g) => g.key === group)?.names ?? []);
    return keyword ? names.filter((name) => name.includes(keyword)) : names;
  }, [query, group]);

  const countFor = (key: string) => {
    const names = key === "all" ? allPlugins : (pluginGroups.find((g) => g.key === key)?.names ?? []);
    const keyword = query.trim().toLowerCase();
    return keyword ? names.filter((name) => name.includes(keyword)).length : names.length;
  };

  return (
    <>
      <PageHero
        kicker="WHAT CAN PLUG IN"
        title="126 块现成能力"
        lede="数据库、缓存、消息队列、HTTP 客户端、Web 框架——常见的 Java 组件大多有现成插件。每个插件 jar 都会被扫描，但目标库不在 classpath 上时就保持 inactive，不再织入；运行时能力则配了对应键才启用。"
      />

      <div className="page-body">
      <Reveal className="prose" variant="fade">
        126 个插件并不是平均分布：Web 框架最多，其次是数据库和 HTTP/RPC 客户端。
        每个插件先检查自己的目标库在不在 classpath 上，不在就保持 inactive，
        不织入、也不注册拦截器。需要注意：只有 servlet 和 springmvc 有端到端 CI 断言，其余是 best-effort，
        框架升级改了类名或签名时拦截可能悄悄失效。先看这张版图，再决定从哪一类查起。
      </Reveal>
      <CategoryMap />

      <Reveal as="h2" className="subhead">
        完整清单
      </Reveal>
      <div className="plugin-toolbar">
        <Input.Search
          allowClear
          placeholder="搜索插件名，例如 kafka、dubbo、jdbc"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          style={{ maxWidth: 380 }}
        />
        <span className="plugin-count">
          {filtered.length} / {allPlugins.length}
        </span>
      </div>
      <div className="plugin-filters" role="group" aria-label="按类别筛选插件">
        {[{ key: "all", label: "全部" }, ...pluginGroups].map((item) => (
          <button
            key={item.key}
            type="button"
            className={item.key === group ? "plugin-filter active" : "plugin-filter"}
            aria-pressed={item.key === group}
            onClick={() => setGroup(item.key)}
          >
            {item.label}
            <span>{countFor(item.key)}</span>
          </button>
        ))}
      </div>
      <div className="plugin-tag-grid">
        {filtered.map((name) => (
          <Tag key={name} className="plugin-tag">
            {name}
          </Tag>
        ))}
        {filtered.length === 0 && <p className="prose">没有匹配的插件，换个关键字试试。</p>}
      </div>

      <Reveal as="h2" className="subhead">
        常用插件与配置
      </Reveal>
      <Reveal className="prose" variant="fade">
        下表的配置键都来自插件源码里实际调用的读取方法，填进 YAML 才会生效。三个插件的运行时名字和模块名不同，
        {" "}<code className="inline">disabledPlugins</code> 与 YAML 里的插件块要用「配置名」那一列。
      </Reveal>
      <Table
        rowKey="key"
        className="plugin-table"
        columns={COLUMNS}
        dataSource={pluginHighlights}
        pagination={false}
        size="middle"
        scroll={{ x: 640 }}
      />

      <Reveal as="h2" className="subhead">
        14 个可选运行时能力
      </Reveal>
      <Reveal className="prose" variant="fade">
        这些 jar 属于 agent 自己，不算业务插件。配了对应的键才会启用（jmx 是例外，默认就开）；发行包里用不上的，直接从 plugins/ 删掉即可，删掉的能力不再加载。
      </Reveal>
      <div className="runtime-grid">
        {runtimeCapabilities.map((capability, index) => (
          <Reveal as="article" key={capability.key} className="runtime-card" delay={index * 45}>
            <code>{capability.name}</code>
            <p>{capability.description}</p>
          </Reveal>
        ))}
      </div>

      <Reveal as="h2" className="subhead">
        自带插件之外
      </Reveal>
      <Reveal className="plugin-jar-visual" variant="fade">
        <PluginJar />
      </Reveal>
      </div>
    </>
  );
}
