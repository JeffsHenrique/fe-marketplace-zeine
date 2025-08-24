interface DashboardHeaderMenuProps {
    hello: string;
}

export function DashboardHeaderMenu({ hello }: DashboardHeaderMenuProps) {
    return (
        <div>
            <span>{hello}</span>
        </div>
    );
}
