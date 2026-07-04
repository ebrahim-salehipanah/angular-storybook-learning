import { Meta, StoryObj } from "@storybook/angular";
import { PaginationComponent } from "./pagination.component";

const meta: Meta<PaginationComponent> = {
    component: PaginationComponent,
    tags: ['autodocs'],
}

export default meta;

type Story = StoryObj<PaginationComponent>;

export const Primary: Story = {
    args: {
        config: {
            totalItems: 300,
            currentPage: 1,
            itemsPerPage: 10,
            showPageSizeSelector: true,
            showFirstLast: true,
            showPrevNext: true,
            showPageNumbers: true,
        },
        currentPage: 1
    }
}