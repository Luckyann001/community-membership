import { Channel, Role } from "@/lib/community/types";

type ChannelListProps = {
  channels: Channel[];
  activeChannelId: string | null;
  role: Role;
  onSelect: (channelId: string) => void;
};

export function ChannelList({
  channels,
  activeChannelId,
  role,
  onSelect
}: ChannelListProps) {
  return (
    <section className="card stack">
      <div>
        <h3>Channels</h3>
        <p className="muted">Choose where to post and follow discussions.</p>
      </div>
      {channels.map((channel) => {
        const disabled = role !== "admin" && channel.requiresMembership && role !== "member";
        const active = channel.id === activeChannelId;

        return (
          <button
            key={channel.id}
            className="button"
            style={{
              justifyContent: "space-between",
              borderColor: active ? "var(--accent)" : undefined
            }}
            onClick={() => onSelect(channel.id)}
            disabled={disabled}
          >
            <span>{channel.name}</span>
            {channel.requiresMembership ? <span className="badge">Members</span> : null}
          </button>
        );
      })}
    </section>
  );
}
