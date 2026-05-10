import { Page, Locator } from '@playwright/test';
import selectors from '../../selectors.json';

export class OrderPizzaPage {
  constructor(private page: Page) {}

  radLarge(): Locator {
    return this.page.locator(selectors.orderPizza.radLarge);
  }

  radMedium(): Locator {
    return this.page.locator(selectors.orderPizza.radMedium);
  }

  radSmall(): Locator {
    return this.page.locator(selectors.orderPizza.radSmall);
  }

  selectFlavor(): Locator {
    return this.page.locator(selectors.orderPizza.selectFlavor);
  }

  radMarinara(): Locator {
    return this.page.locator(selectors.orderPizza.radMarinara);
  }

  radBuffalo(): Locator {
    return this.page.locator(selectors.orderPizza.radBuffalo);
  }

  radBarbeque(): Locator {
    return this.page.locator(selectors.orderPizza.radBarbeque);
  }

  onions(): Locator {
    return this.page.locator(selectors.orderPizza.onions);
  }

  greenOlive(): Locator {
    return this.page.locator(selectors.orderPizza.greenOlive);
  }

  tomatoes(): Locator {
    return this.page.locator(selectors.orderPizza.tomatoes);
  }

  quantity(): Locator {
    return this.page.locator(selectors.orderPizza.quantity);
  }

  addToCart(): Locator {
    return this.page.locator(selectors.orderPizza.addToCart);
  }

  addedMessage(): Locator {
    return this.page.locator(selectors.orderPizza.addedMessage);
  }

  quantityModal(): Locator {
    return this.page.locator(selectors.orderPizza.quantityModal);
  }

  quantityModalClose(): Locator {
    return this.page.locator(selectors.orderPizza.quantityModalClose);
  }

  successModal(): Locator {
    return this.page.locator(selectors.orderPizza.successModal);
  }
}
