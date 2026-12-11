// Asset: classic_hot_dog | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi street-food hot dog with split brioche bun, curved grilled frankfurter,
// dual condiment waves, optional checkered paper boat tray, toppings, and diner skewer flag.

export const meta = {
    id: 'classic_hot_dog',
    name: 'Classic Street Hot Dog',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['hot_dog', 'food', 'street_food', 'snack', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        styleVariant: { type: 'select', group: 'style', default: 'classic_american', options: ['classic_american', 'chili_cheese', 'chicago_garden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunLength: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.02 },
        hasPaperTray: { type: 'boolean', group: 'structure', default: true },
        hasToppings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Ballpark Dog', values: { styleVariant: 'classic_american', accentColor: '', bunLength: 0.38, hasPaperTray: true, hasToppings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quick Snack Dog', values: { styleVariant: 'classic_american', accentColor: '', bunLength: 0.30, hasPaperTray: false, hasToppings: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Footlong Chili Cheese', values: { styleVariant: 'chili_cheese', accentColor: '', bunLength: 0.48, hasPaperTray: true, hasToppings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Late-Night Chicago Stand', values: { styleVariant: 'chicago_garden', accentColor: '#FF9E2C', bunLength: 0.40, hasPaperTray: true, hasToppings: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Handheld Chili Dog', values: { styleVariant: 'chili_cheese', accentColor: '#E84A27', bunLength: 0.36, hasPaperTray: false, hasToppings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cheeseburger_deluxe', 'crispy_french_fries', 'diner_soda_cup', 'street_food_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const styleVariant = pick(options.styleVariant, ['classic_american', 'chili_cheese', 'chicago_garden'], 'classic_american');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunLength = clamp(options.bunLength, 0.30, 0.48, 0.38);
    const hasPaperTray = options.hasPaperTray !== undefined ? Boolean(options.hasPaperTray) : true;
    const hasToppings = options.hasToppings !== undefined ? Boolean(options.hasToppings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ styleVariant, accentColor, bunLength, hasPaperTray, hasToppings, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_american: {
            crust: '#DFA157', crumb: '#F8E6BE', sausage: '#BC442E', char: '#4A1D15',
            sauceA: '#F5BC1A', sauceB: '#CC2B2B', garnish: '#4E9A36', bits: '#FFF7E8',
            tray: '#FAF3E6', trayAccent: '#D63838', flagGlow: '#FF9E2C'
        },
        chili_cheese: {
            crust: '#D69145', crumb: '#F5DFB0', sausage: '#A83824', char: '#3E1610',
            sauceA: '#F4A91E', sauceB: '#8C2F16', garnish: '#5BA33A', bits: '#FFE07A',
            tray: '#F8EFE0', trayAccent: '#C94A22', flagGlow: '#FFB347'
        },
        chicago_garden: {
            crust: '#E3AA62', crumb: '#FAF0D2', sausage: '#B6412D', char: '#461C14',
            sauceA: '#F7C924', sauceB: '#3E9B3B', garnish: '#2E8B47', bits: '#FFF9F0',
            tray: '#F5F7FA', trayAccent: '#2F6FD6', flagGlow: '#00E5FF'
        }
    };
    const pal = PALETTES[styleVariant] || PALETTES.classic_american;
    const accentHex = resolveHex(accentColor, pal.trayAccent);
    const glowHex = resolveHex(accentColor, pal.flagGlow);

    const bunL = bunLength * S;
    const bunW = 0.136 * S;
    const bunH = 0.094 * S;
    const rSausage = 0.043 * S;
    const sausageL = bunL * 1.18;
    const trayH = 0.056 * S;
    const trayFloorT = 0.008 * S;
    const bunBaseY = hasPaperTray ? trayFloorT + 0.003 * S : 0;
    const sausageY = bunBaseY + bunH * 0.68;

    const L = strictLayout({
        S, bunL, bunW, bunH, rSausage, sausageL,
        trayW: bunL + 0.068 * S,
        trayD: bunW + 0.044 * S,
        trayH, trayFloorT, bunBaseY, sausageY,
        rMustard: 0.0085 * S,
        rKetchup: 0.0080 * S,
        rPick: 0.0032 * S,
        centerY: sausageY
    });

    const matCrust = makeMat('mat_bun_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matCrumb = makeMat('mat_bun_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
    });
    const matSausage = makeMat('mat_sausage', 'organic_skin', {
        color: pal.sausage, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matChar = makeMat('mat_grill_char', 'secondary_trim', {
        color: pal.char, roughness: 0.64, metalness: 0.02
    });
    const matSauceA = makeMat('mat_sauce_a', 'primary_surface', {
        color: pal.sauceA, roughness: 0.16, metalness: 0.02,
        clearcoat: 0.45, clearcoatRoughness: 0.15
    });
    const matSauceB = makeMat('mat_sauce_b', 'cloth_accent', {
        color: pal.sauceB, roughness: 0.14, metalness: 0.02,
        clearcoat: 0.50, clearcoatRoughness: 0.14
    });
    const matGarnish = makeMat('mat_garnish', 'organic_skin', {
        color: pal.garnish, roughness: 0.28, metalness: 0.02, aoMode: 'warm'
    });
    const matBits = makeMat('mat_topping_bits', 'secondary_trim', {
        color: pal.bits, roughness: 0.48, metalness: 0.0
    });
    const matTray = makeMat('mat_paper_tray', 'cloth_accent', {
        color: pal.tray, roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matTrayTrim = makeMat('mat_tray_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.72, metalness: 0.02
    });
    const matWoodPick = makeMat('mat_wood_pick', 'wood_natural', {
        color: '#C89B63', roughness: 0.72, metalness: 0.0, microKind: 'wood'
    });
    const matFlagGlow = makeMat('mat_flag_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.styleVariant] || PALETTES.classic_american;
        const tAccent = rHex(applied.accentColor, p.trayAccent);
        const fGlow = rHex(applied.accentColor, p.flagGlow);
        if (matByName.mat_bun_crust) matByName.mat_bun_crust.color.set(p.crust);
        if (matByName.mat_bun_crumb) matByName.mat_bun_crumb.color.set(p.crumb);
        if (matByName.mat_sausage) matByName.mat_sausage.color.set(p.sausage);
        if (matByName.mat_sauce_a) matByName.mat_sauce_a.color.set(p.sauceA);
        if (matByName.mat_sauce_b) matByName.mat_sauce_b.color.set(p.sauceB);
        if (matByName.mat_garnish) matByName.mat_garnish.color.set(p.garnish);
        if (matByName.mat_topping_bits) matByName.mat_topping_bits.color.set(p.bits);
        if (matByName.mat_paper_tray) matByName.mat_paper_tray.color.set(p.tray);
        if (matByName.mat_tray_accent) matByName.mat_tray_accent.color.set(tAccent);
        if (matByName.mat_flag_emissive) {
            matByName.mat_flag_emissive.color.set(fGlow);
            setDayEmissive(matByName.mat_flag_emissive, fGlow, 0.18);
            setNightEmissive(matByName.mat_flag_emissive, fGlow, 1.35);
        }
    });

    const evalSausageY = (u) => {
        const arch = Math.sin(u * Math.PI) * 0.012 * S;
        return L.sausageY + arch;
    };
    const evalSausageZ = (u) => Math.sin((u - 0.5) * Math.PI) * 0.008 * S;

    // 1. Primary Massing: Split Brioche Bun with Concave Cleft
    const bunBaseGeo = makeRoundedBox(L.bunL, L.bunH * 0.44, L.bunW * 0.86, 0.020 * S, { segments: 3, smoothness: 2.35, taper: 1.06 });
    const bunBase = markNamedPart(makeMesh('hotdog_bun_base', bunBaseGeo, matCrust));
    bunBase.position.set(0, L.bunBaseY + L.bunH * 0.22, 0);
    animGroup.add(bunBase);
    bunBaseGeo.dispose();

    const lobeGeo = makeRoundedBox(L.bunL * 0.99, L.bunH * 0.68, L.bunW * 0.48, 0.024 * S, { segments: 3, smoothness: 2.45 });
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const lobe = markNamedPart(makeMesh(`hotdog_bun_lobe_${tag}`, lobeGeo, matCrust));
        lobe.position.set(0, L.bunBaseY + L.bunH * 0.56, sgn * L.bunW * 0.27);
        lobe.rotation.x = sgn * 0.19;
        animGroup.add(lobe);
    }
    lobeGeo.dispose();

    const crumbGeo = makeRoundedBox(L.bunL * 0.94, L.bunH * 0.30, L.bunW * 0.42, 0.012 * S, { segments: 2, smoothness: 2.2 });
    const crumbBed = makeMesh('hotdog_bun_crumb_bed', crumbGeo, matCrumb);
    crumbBed.position.set(0, L.bunBaseY + L.bunH * 0.48, 0);
    animGroup.add(crumbBed);
    crumbGeo.dispose();

    const heelGeo = makeSmoothBlob(L.bunW * 0.36, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.58, scaleY: 0.72, scaleZ: 1.05, seed: 11 });
    for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
        const heel = makeMesh(`hotdog_bun_heel_${tag}`, heelGeo, matCrust);
        heel.position.set(sgn * (L.bunL * 0.46), L.bunBaseY + L.bunH * 0.42, 0);
        animGroup.add(heel);
    }
    heelGeo.dispose();

    // 2. Hero Frankfurter Sausage + Natural-Casing Tips + Seared Grill Marks
    const sausagePts = [];
    const sausageRadii = [];
    const sSteps = 10;
    for (let i = 0; i <= sSteps; i++) {
        const u = i / sSteps;
        const x = (u - 0.5) * L.sausageL;
        sausagePts.push([x, evalSausageY(u), evalSausageZ(u)]);
        const endCap = i === 0 || i === sSteps ? 0.14 : (i === 1 || i === sSteps - 1 ? 0.86 : 1.0);
        sausageRadii.push(L.rSausage * endCap);
    }
    const sausageGeo = makeTaperedTube(sausagePts, sausageRadii, 24, 16, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('hotdog_sausage_main', sausageGeo, matSausage)));
    sausageGeo.dispose();

    const tipGeo = makeLatheProfile([
        [0, 0], [L.rSausage * 0.24, 0], [L.rSausage * 0.18, 0.008 * S],
        [L.rSausage * 0.10, 0.013 * S], [0, 0.015 * S]
    ], 10);
    for (const [tag, sgn, uEnd] of [['l', -1, 0], ['r', 1, 1]]) {
        const tip = makeMesh(`hotdog_sausage_tip_${tag}`, tipGeo, matSausage);
        tip.position.set(sgn * (L.sausageL * 0.495), evalSausageY(uEnd), evalSausageZ(uEnd));
        tip.rotation.z = sgn * (-Math.PI * 0.5);
        animGroup.add(tip);
    }
    tipGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const u = 0.16 + (i / 5) * 0.68;
        const cx = (u - 0.5) * L.sausageL;
        const cy = evalSausageY(u);
        const cz = evalSausageZ(u);
        const markPts = [];
        for (let k = -2; k <= 2; k++) {
            const ang = k * 0.36;
            const px = cx + k * 0.006 * S;
            const py = cy + Math.cos(ang) * (L.rSausage - 0.001 * S);
            const pz = cz + Math.sin(ang) * (L.rSausage - 0.001 * S);
            markPts.push([px, py, pz]);
        }
        const markGeo = makeTaperedTube(markPts, 0.0042 * S, 8, 6, { profile: 'd_trim', aspect: 0.45, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`hotdog_grill_mark_${i + 1}`, markGeo, matChar, false));
        markGeo.dispose();
    }

    // 3. Dual Glossy Condiment Waves (Counter-Phase, Zero Z-Fighting)
    const buildSauceWave = (name, mat, rTube, cycles, phase, ampZ, yLift) => {
        const pts = [];
        const n = 26;
        for (let i = 0; i <= n; i++) {
            const t = i / n;
            const u = 0.10 + t * 0.80;
            const x = (u - 0.5) * L.sausageL;
            const zOff = Math.sin(t * Math.PI * 2 * cycles + phase) * ampZ;
            const z = evalSausageZ(u) + zOff;
            const radClamp = Math.min(0.85, Math.abs(zOff) / L.rSausage);
            const yArc = Math.sqrt(Math.max(0.15, 1 - radClamp * radClamp)) * L.rSausage;
            pts.push([x, evalSausageY(u) + yArc + yLift, z]);
        }
        const waveGeo = makeTaperedTube(pts, rTube, 28, 8, { profile: 'd_trim', aspect: 0.68, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(name, waveGeo, mat)));
        waveGeo.dispose();
    };
    buildSauceWave('hotdog_mustard_wave', matSauceA, L.rMustard, 3.5, 0, L.rSausage * 0.58, 0.001 * S);
    buildSauceWave('hotdog_ketchup_wave', matSauceB, L.rKetchup, 3.0, Math.PI, L.rSausage * 0.46, 0.004 * S);

    // 4. Optional Flared Paper Boat Tray + Checkered Diner Decal
    if (hasPaperTray) {
        const trayBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.trayW, L.trayH, L.trayD, 0.009 * S, L.trayH - L.trayFloorT, 0.003 * S, { upAxis: '+y' }
        ));
        const trayBody = markNamedPart(makeMesh('hotdog_paper_tray', trayBodyGeo, matTray));
        trayBody.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayBody);
        trayBodyGeo.dispose();

        const rimLongGeo = makeRoundedBox(L.trayW + 0.012 * S, 0.012 * S, 0.008 * S, 0.002 * S, { segments: 2, smoothness: 2.2 });
        for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
            const rim = makeMesh(`hotdog_tray_rim_${tag}`, rimLongGeo, matTrayTrim);
            rim.position.set(0, L.trayH - 0.002 * S, sgn * (L.trayD * 0.5 + 0.002 * S));
            rim.rotation.x = sgn * 0.28;
            animGroup.add(rim);
        }
        rimLongGeo.dispose();

        const rimEndGeo = makeRoundedBox(0.008 * S, 0.012 * S, L.trayD + 0.010 * S, 0.002 * S, { segments: 2, smoothness: 2.2 });
        for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
            const rim = makeMesh(`hotdog_tray_rim_${tag}`, rimEndGeo, matTrayTrim);
            rim.position.set(sgn * (L.trayW * 0.5 + 0.002 * S), L.trayH - 0.002 * S, 0);
            rim.rotation.z = -sgn * 0.28;
            animGroup.add(rim);
        }
        rimEndGeo.dispose();

        const trayDecalMat = makeCanvasDecal('mat_tray_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.tray;
            ctx.fillRect(0, 0, w, h);
            const cell = Math.floor(h / 4);
            ctx.fillStyle = accentHex;
            for (let gx = 0; gx < w; gx += cell) {
                for (let gy = 0; gy < h; gy += cell) {
                    if (((gx / cell) + (gy / cell)) % 2 === 0) ctx.fillRect(gx, gy, cell, cell);
                }
            }
            ctx.fillStyle = pal.tray;
            ctx.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
            ctx.strokeStyle = accentHex;
            ctx.lineWidth = 4;
            ctx.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
            ctx.fillStyle = '#2B221E';
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('HOT DOGS', w * 0.5, h * 0.52, w * 0.60);
        }, { width: 256, height: 96, roughness: 0.78, metalness: 0.0 });

        mountSurfaceDecal('hotdog_tray_decal_front', trayBody, trayDecalMat, [L.trayW * 0.82, L.trayH * 0.72], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('hotdog_tray_decal_back', trayBody, trayDecalMat, [L.trayW * 0.82, L.trayH * 0.72], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 5. Optional Toppings: Relish Chunks, Diced Onions, Sesame Seeds & Asymmetric Diner Flag
    if (hasToppings) {
        const relishGeo = makeSmoothBlob(0.011 * S, { wSeg: 7, hSeg: 6, amp: 0.18, freq: 2.8, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 23 });
        for (let i = 0; i < 6; i++) {
            const side = i % 2 === 0 ? 1 : -1;
            const u = 0.20 + (i / 5) * 0.60;
            const x = (u - 0.5) * L.bunL;
            const relish = makeMesh(`hotdog_relish_${i + 1}`, relishGeo, matGarnish);
            relish.position.set(x, evalSausageY(u) + L.rSausage * 0.35, evalSausageZ(u) + side * (L.rSausage * 0.82));
            relish.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(relish);
        }
        relishGeo.dispose();

        const bitGeo = makeRoundedBox(0.011 * S, 0.009 * S, 0.011 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
        for (let i = 0; i < 6; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            const u = 0.24 + (i / 5) * 0.52;
            const x = (u - 0.5) * L.bunL;
            const bit = makeMesh(`hotdog_onion_${i + 1}`, bitGeo, matBits);
            bit.position.set(x, evalSausageY(u) + L.rSausage * 0.72, evalSausageZ(u) + side * (L.rSausage * 0.42));
            bit.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
            animGroup.add(bit);
        }
        bitGeo.dispose();

        const seedGeo = makeLatheProfile([
            [0, 0], [0.0038 * S, 0.002 * S], [0.0028 * S, 0.007 * S], [0, 0.010 * S]
        ], 6, [1.0, 1.0, 0.55]);
        for (let i = 0; i < 6; i++) {
            const side = i % 2 === 0 ? 1 : -1;
            const u = 0.18 + (i / 5) * 0.64;
            const seedMesh = makeMesh(`hotdog_sesame_${i + 1}`, seedGeo, matBits, false);
            seedMesh.position.set((u - 0.5) * L.bunL * 0.86, L.bunBaseY + L.bunH * 0.87, side * (L.bunW * 0.30));
            seedMesh.rotation.set(Math.PI * 0.5, rand() * Math.PI, side * 0.22);
            animGroup.add(seedMesh);
        }
        seedGeo.dispose();

        // Asymmetric Wooden Skewer & Diner Flag
        const pickX = L.bunL * 0.20;
        const pickBaseY = evalSausageY(0.70) + L.rSausage * 0.20;
        const pickH = 0.115 * S;
        const pickGeo = makeLatheProfile([
            [0, 0], [L.rPick, 0.008 * S], [L.rPick, pickH], [0, pickH + 0.004 * S]
        ], 8);
        const pickMesh = markNamedPart(makeMesh('hotdog_skewer_stick', pickGeo, matWoodPick));
        pickMesh.position.set(pickX, pickBaseY, evalSausageZ(0.70));
        pickMesh.rotation.z = -0.14;
        animGroup.add(pickMesh);
        pickGeo.dispose();

        const flagGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
        const flagMesh = makeMesh('hotdog_skewer_flag', flagGeo, matTrayTrim);
        flagMesh.position.set(pickX + 0.036 * S, pickBaseY + pickH - 0.018 * S, evalSausageZ(0.70));
        flagMesh.rotation.z = -0.14;
        animGroup.add(flagMesh);
        flagGeo.dispose();

        const emblemGeo = makeSmoothBlob(0.0075 * S, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55, seed: 31 });
        const emblemMesh = makeMesh('hotdog_flag_emblem', emblemGeo, matFlagGlow, false);
        emblemMesh.position.set(pickX + 0.038 * S, pickBaseY + pickH - 0.018 * S, evalSausageZ(0.70) + 0.003 * S);
        animGroup.add(emblemMesh);
        emblemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_hotdog_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}