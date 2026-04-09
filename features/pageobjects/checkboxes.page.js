class CheckboxesPage {
  get elements() {
    return {
      header: () => $("h3"),
      checkbox: (num) => $(`input[type="checkbox"]`),
    };
  }

  async select(num) {
    const checkbox = await this.elements.checkbox(num);
    if (await checkbox.isSelected()) return;
    await checkbox.click();
  }
}

export default new CheckboxesPage();
