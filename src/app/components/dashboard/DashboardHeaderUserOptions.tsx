interface DashboardHeaderUserOptionsProps {
    hello: string;
}

export function DashboardHeaderUserOptions({
    hello,
}: DashboardHeaderUserOptionsProps) {
    return (
        <div>
            <span>{hello}</span>
        </div>
    );
}
