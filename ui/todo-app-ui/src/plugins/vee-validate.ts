import { defineRule, configure } from 'vee-validate'
import * as AllRules from '@vee-validate/rules'
import { localize } from '@vee-validate/i18n'
import english from '@vee-validate/i18n/dist/locale/en.json'

import {
    parse,
    parseISO,
    isValid,
    differenceInMilliseconds,
    format
} from 'date-fns'
import * as dateLocales from 'date-fns/locale'

// DEFINE RULES

Object.keys(AllRules).forEach((rule) => {
    // @ts-ignore
    defineRule(rule, AllRules[rule])
})

defineRule('boolean', (value: boolean) => {
    return typeof value === 'boolean'
})

defineRule('dateFormat', (value: string, args: string[]) => {
    if (!value || value.length === 0) return true
    const localeKeys = Object.keys(dateLocales)
    const defaultLocale = dateLocales.frCA
    const locale =
        args.length > 1
            ? localeKeys.includes(args[1])
                ? // @ts-ignore
                dateLocales[args[1]]
                : defaultLocale
            : defaultLocale

    const parsed = parse(value, args[0], new Date(), { locale })
    return isValid(parsed)
})

defineRule('isoDate', (value: string, args: string[]) => {
    if (!value || value.length === 0) return true

    const parsed = parseISO(value)
    return isValid(parsed)
})

defineRule('minDate', (value: string, args: string[]) => {
    if (!value || value.length === 0) return true

    console.log({ value, args })

    const minDate = parseISO(args[0])
    const parsed = parseISO(value)

    // ensure valid tests
    if (!isValid(parsed) || !isValid(minDate)) return true

    return differenceInMilliseconds(parsed, minDate) >= 0
        ? true
        : `Must be after ${format(minDate, 'MM/dd/yyyy')}`
})

defineRule('maxDate', (value: string, args: string[]) => {
    if (!value || value.length === 0) return true

    const maxDate = parseISO(args[0])
    const parsed = parseISO(value)

    // ensure valid tests
    if (!isValid(parsed) || !isValid(maxDate)) return true

    return differenceInMilliseconds(maxDate, parsed) >= 0
        ? true
        : `Must be before ${format(maxDate, 'MM/dd/yyyy')}`
})

// CONFIGURE MESSAGING

Object.keys(english.messages).forEach((key) => {
    //@ts-ignore
    english.messages[key] = english.messages[key]
        .replace('{field}', 'field')
        .replace('field field', 'field')
})

configure({
    generateMessage: localize(english.code, {
        messages: {
            ...english.messages, // Base Messages
            date: 'Must be a valid date',
            isoDate: 'Must be a valid date'
        }
    })
})
