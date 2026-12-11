// Asset: poker_chip_stack | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase
// Chunky vinyl-chibi casino poker chip stacks with notched edge-spots, baize walnut tray, dealer puck & VIP glow.

export const meta = {
    id: 'poker_chip_stack',
    name: 'Casino Poker Chip Stack',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token', 'tabletop_prop'],
    sceneTags: ['poker', 'casino', 'chips', 'stack', 'boardgame', 'tabletop', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'royal_sapphire', 'emerald_vip', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chipCount: { type: 'number', group: 'proportion', default: 10, min: 5, max: 14, step: 1 },
        hasDealerButton: { type: 'boolean', group: 'structure', default: true },
        hasSideStacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'High Roller Stack', values: { colorway: 'classic_crimson', accentColor: '', chipCount: 10, hasDealerButton: true, hasSideStacks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ante Short Stack', values: { colorway: 'royal_sapphire', accentColor: '', chipCount: 5, hasDealerButton: false, hasSideStacks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'All-In Jackpot', values: { colorway: 'obsidian_gold', accentColor: '', chipCount: 14, hasDealerButton: true, hasSideStacks: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Lounge VIP', values: { colorway: 'emerald_vip', accentColor: '#00E5FF', chipCount: 11, hasDealerButton: true, hasSideStacks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Tower & Dealer', values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', chipCount: 9, hasDealerButton: true, hasSideStacks: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['casino_playing_cards', 'wooden_dice_tray', 'polyhedral_dice_set', 'brass_roulette_wheel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeCogPoints, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'royal_sapphire', 'emerald_vip', 'obsidian_gold'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chipCount = clampInt(options.chipCount, 5, 14, 10);
    const hasDealerButton = options.hasDealerButton !== undefined ? Boolean(options.hasDealerButton) : true;
    const hasSideStacks = options.hasSideStacks !== undefined ? Boolean(options.hasSideStacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, chipCount, hasDealerButton, hasSideStacks, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_crimson: { hero: '#C93B4B', left: '#2F6FD6', right: '#3B8C5A', stripe: '#FFF6E5', baize: '#246B46', wood: '#7A4C2A', brass: '#D4A24C', glow: '#FF9E2C', die: '#B8293D' },
        royal_sapphire: { hero: '#2F6FD6', left: '#C93B4B', right: '#D4A24C', stripe: '#FFF6E5', baize: '#1F5C4E', wood: '#6E4726', brass: '#D8B25C', glow: '#00E5FF', die: '#2359B5' },
        emerald_vip: { hero: '#2E8B57', left: '#343A46', right: '#C93B4B', stripe: '#FFF4DC', baize: '#1B5E3C', wood: '#5C3A21', brass: '#E0B454', glow: '#00E5FF', die: '#C93B4B' },
        obsidian_gold: { hero: '#2E333B', left: '#C93B4B', right: '#D4A24C', stripe: '#F7E7C4', baize: '#6B1F2B', wood: '#4D301C', brass: '#E6B84C', glow: '#FF9E2C', die: '#2A2F38' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rChip = 0.068 * S;
    const chipH = 0.020 * S;
    const rDealer = 0.048 * S;
    const dealerH = 0.024 * S;
    const trayH = 0.036 * S;
    const recessDepth = 0.016 * S;
    const trayW = hasSideStacks ? 0.49 * S : 0.24 * S;
    const trayD = hasSideStacks ? 0.39 * S : (hasDealerButton ? 0.36 * S : 0.24 * S);
    const trayBorder = 0.026 * S;
    const baizeY = hasSideStacks || hasDealerButton ? (trayH - recessDepth + 0.004 * S) : (0.024 * S);

    const L = strictLayout({
        S,
        rChip,
        chipH,
        rEdgeSpot: rChip + 0.0042 * S,
        rDealer,
        dealerH,
        trayW,
        trayD,
        trayH,
        trayBorder,
        recessDepth,
        rCoaster: 0.118 * S,
        coasterH: 0.028 * S,
        baizeY,
        heroX: 0,
        heroZ: hasSideStacks ? -0.068 * S : (hasDealerButton ? -0.056 * S : 0),
        leftX: -0.126 * S,
        leftZ: 0.052 * S,
        rightX: 0.126 * S,
        rightZ: 0.044 * S,
        dealerX: 0,
        dealerZ: hasSideStacks ? 0.098 * S : 0.092 * S,
        dieX: 0.156 * S,
        dieZ: -0.106 * S,
        dieSize: 0.030 * S,
        rStud: 0.0085 * S,
        pickupY: baizeY + chipCount * chipH * 0.55
    });

    const matHeroChip = makeMat('mat_chip_hero', 'primary_surface', { color: pal.hero, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matLeftChip = makeMat('mat_chip_left', 'primary_surface', { color: pal.left, roughness: 0.44, metalness: 0.04 });
    const matRightChip = makeMat('mat_chip_right', 'primary_surface', { color: pal.right, roughness: 0.44, metalness: 0.04 });
    const matStripe = makeMat('mat_chip_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.48, metalness: 0.02 });
    const matBaize = makeMat('mat_baize_felt', 'cloth_accent', { color: pal.baize, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.02 });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDealer = makeMat('mat_dealer_ceramic', 'secondary_trim', { color: '#F9F6EE', roughness: 0.16, metalness: 0.06 });
    const matDie = makeMat('mat_casino_die', 'glass_clear', { color: pal.die, roughness: 0.12, metalness: 0.12 });
    const matVipGlow = makeMat('mat_vip_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chip_hero) matByName.mat_chip_hero.color.set(p.hero);
        if (matByName.mat_chip_left) matByName.mat_chip_left.color.set(p.left);
        if (matByName.mat_chip_right) matByName.mat_chip_right.color.set(p.right);
        if (matByName.mat_chip_stripe) matByName.mat_chip_stripe.color.set(p.stripe);
        if (matByName.mat_baize_felt) matByName.mat_baize_felt.color.set(p.baize);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_casino_die) matByName.mat_casino_die.color.set(p.die);
        if (matByName.mat_vip_glow) {
            matByName.mat_vip_glow.color.set(g);
            setDayEmissive(matByName.mat_vip_glow, g, 0.16);
            setNightEmissive(matByName.mat_vip_glow, g, 1.45);
        }
    });

    const makeDenomDecal = (name, valueText, ringHex) => makeCanvasDecal(name, (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF8EC';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = ringHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([w * 0.035, w * 0.035]);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#232730';
        ctx.font = `900 ${Math.round(w * 0.25)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(valueText, cx, cy + h * 0.02, w * 0.62);
        ctx.fillStyle = ringHex;
        ctx.font = `700 ${Math.round(w * 0.09)}px sans-serif`;
        ctx.fillText('CLUB ROYALE', cx, cy - h * 0.20, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

    const matDecal500 = makeDenomDecal('decal_chip_500', '$500', pal.hero);
    const matDecal100 = makeDenomDecal('decal_chip_100', '$100', pal.left);
    const matDecal25 = makeDenomDecal('decal_chip_25', '$25', pal.right);
    const matDecalDealer = makeCanvasDecal('decal_dealer_puck', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#F9F6EE';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#232730';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.22, w * 0.045, 0, Math.PI * 2);
        ctx.arc(cx, cy + h * 0.22, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E222A';
        ctx.font = `900 ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DEALER', cx, cy + h * 0.01, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.20, metalness: 0.04 });

    // 1. Grounded Walnut & Baize Tray or Circular Coaster
    if (hasSideStacks || hasDealerButton) {
        const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.recessDepth, 0.005 * S, { upAxis: '+y' }));
        const trayMesh = markNamedPart(makeMesh('casino_walnut_tray', trayGeo, matWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const feltW = L.trayW - L.trayBorder * 2 - 0.006 * S;
        const feltD = L.trayD - L.trayBorder * 2 - 0.006 * S;
        const feltGeo = makeRoundedBox(feltW, 0.008 * S, feltD, 0.003 * S, 1, 2.4);
        const feltMesh = markNamedPart(makeMesh('casino_baize_liner', feltGeo, matBaize));
        feltMesh.position.set(0, L.baizeY - 0.004 * S, 0);
        animGroup.add(feltMesh);
        feltGeo.dispose();

        const glowStripGeo = makeRoundedBox(L.trayW * 0.56, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
        for (const [tag, zSgn] of [['front', 1], ['back', -1]]) {
            const strip = makeMesh(`tray_vip_glow_${tag}`, glowStripGeo, matVipGlow, false);
            strip.position.set(0, L.trayH * 0.52, zSgn * (L.trayD * 0.5 + 0.0015 * S));
            animGroup.add(strip);
        }
        glowStripGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.trayH + 0.004 * S, 0.034 * S, 0.006 * S, 1, 2.5));
        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        let ci = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                ci++;
                const cx = sx * (L.trayW * 0.5 - 0.010 * S);
                const cz = sz * (L.trayD * 0.5 - 0.010 * S);
                const brk = makeMesh(`tray_brass_corner_${ci}`, cornerGeo, matBrass);
                brk.position.set(cx, L.trayH * 0.5 + 0.002 * S, cz);
                animGroup.add(brk);
                const stud = makeMesh(`tray_corner_stud_${ci}`, studGeo, matBrass);
                stud.position.set(cx, L.trayH + 0.004 * S, cz);
                animGroup.add(stud);
            }
        }
        cornerGeo.dispose();
        studGeo.dispose();
    } else {
        const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, 0.006 * S],
            [L.rCoaster, L.coasterH - 0.004 * S], [L.rCoaster * 0.94, L.coasterH],
            [L.rCoaster * 0.84, L.coasterH], [L.rCoaster * 0.82, L.baizeY - 0.002 * S], [0, L.baizeY - 0.002 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('casino_walnut_coaster', coasterGeo, matWood)));
        coasterGeo.dispose();

        const feltDiscGeo = makeLatheProfile([
            [0, L.baizeY - 0.004 * S], [L.rCoaster * 0.80, L.baizeY - 0.004 * S],
            [L.rCoaster * 0.80, L.baizeY], [0, L.baizeY]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('casino_baize_pad', feltDiscGeo, matBaize)));
        feltDiscGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoaster * 0.97, 0.008 * S], [L.rCoaster + 0.005 * S, 0.010 * S],
            [L.rCoaster + 0.005 * S, 0.019 * S], [L.rCoaster * 0.97, 0.021 * S]
        ], 20));
        animGroup.add(makeMesh('coaster_brass_bezel', bezelGeo, matBrass));
        bezelGeo.dispose();

        const glowRingGeo = makeLatheProfile([
            [L.rCoaster * 0.98, 0.002 * S], [L.rCoaster + 0.0045 * S, 0.003 * S],
            [L.rCoaster + 0.0045 * S, 0.0075 * S], [L.rCoaster * 0.98, 0.008 * S]
        ], 20);
        animGroup.add(makeMesh('coaster_vip_glow_ring', glowRingGeo, matVipGlow, false));
        glowRingGeo.dispose();

        const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`coaster_brass_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.cos(ang) * (L.rCoaster * 0.90), L.coasterH + 0.001 * S, Math.sin(ang) * (L.rCoaster * 0.90));
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    // 2. Shared Sculpted Poker Chip & 6-Spot Edge-Stripe Geometries
    const chipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rChip * 0.91, 0],
        [L.rChip, L.chipH * 0.16],
        [L.rChip, L.chipH * 0.84],
        [L.rChip * 0.91, L.chipH],
        [0, L.chipH]
    ], 18));
    const cogPts = makeCogPoints(6, L.rEdgeSpot, L.rChip * 0.82, 0.34);
    const stripeGeo = makeBeveledExtrude(cogPts, L.chipH * 0.54, 0.0016 * S, { axis: 'y', bevelSegments: 1 });

    const buildChipStack = (prefix, count, cx, cz, chipMat, topDecalMat, jitterAmt) => {
        let topChipMesh = null;
        for (let i = 0; i < count; i++) {
            const jx = i === 0 ? 0 : (rand() - 0.5) * jitterAmt;
            const jz = i === 0 ? 0 : (rand() - 0.5) * jitterAmt;
            const yaw = (rand() - 0.5) * 0.9;
            const yBase = L.baizeY + i * L.chipH;
            const body = makeMesh(`${prefix}_chip_${i + 1}`, chipGeo, chipMat);
            body.position.set(cx + jx, yBase, cz + jz);
            body.rotation.y = yaw;
            animGroup.add(i === count - 1 ? markNamedPart(body) : body);

            const stripe = makeMesh(`${prefix}_stripe_${i + 1}`, stripeGeo, matStripe);
            stripe.position.set(cx + jx, yBase + L.chipH * 0.5, cz + jz);
            stripe.rotation.y = yaw;
            animGroup.add(stripe);

            if (i === count - 1) topChipMesh = body;
        }
        if (topChipMesh && topDecalMat) {
            const decalDia = L.rChip * 1.44;
            mountSurfaceDecal(`${prefix}_top_medallion`, topChipMesh, topDecalMat, [decalDia, decalDia], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
            });
        }
        return topChipMesh;
    };

    // Hero Stack
    buildChipStack('hero_stack', chipCount, L.heroX, L.heroZ, matHeroChip, matDecal500, 0.006 * S);

    // 3. Side Stacks & Twin Casino Dice (when hasSideStacks)
    if (hasSideStacks) {
        const leftCount = Math.max(3, Math.round(chipCount * 0.65));
        const rightCount = Math.max(2, Math.round(chipCount * 0.42));
        buildChipStack('left_stack', leftCount, L.leftX, L.leftZ, matLeftChip, matDecal100, 0.005 * S);
        buildChipStack('right_stack', rightCount, L.rightX, L.rightZ, matRightChip, matDecal25, 0.005 * S);

        const dieGeo = makeRoundedBox(L.dieSize, L.dieSize, L.dieSize, 0.005 * S, 2, 2.35);
        const pipGeo = new THREE.SphereGeometry(0.0024 * S, 6, 4);
        for (const [tag, sgn, yaw] of [['l', -1, 0.35], ['r', 1, -0.52]]) {
            const die = markNamedPart(makeMesh(`casino_die_${tag}`, dieGeo, matDie));
            die.position.set(sgn * L.dieX, L.baizeY + L.dieSize * 0.5, L.dieZ);
            die.rotation.y = yaw;
            animGroup.add(die);

            const pipOffsets = sgn < 0
                ? [[0, 0], [-0.007, -0.007], [0.007, 0.007]]
                : [[-0.007, -0.007], [0.007, -0.007], [-0.007, 0.007], [0.007, 0.007]];
            for (let pi = 0; pi < pipOffsets.length; pi++) {
                const [px, pz] = pipOffsets[pi];
                const pip = makeMesh(`casino_die_${tag}_pip_${pi + 1}`, pipGeo, matStripe, false);
                const c = Math.cos(yaw), s = Math.sin(yaw);
                pip.position.set(
                    sgn * L.dieX + (px * c - pz * s) * S,
                    L.baizeY + L.dieSize + 0.0008 * S,
                    L.dieZ + (px * s + pz * c) * S
                );
                animGroup.add(pip);
            }
        }
        dieGeo.dispose();
        pipGeo.dispose();
    }

    chipGeo.dispose();
    stripeGeo.dispose();

    // 4. Chunky Porcelain DEALER Puck (when hasDealerButton)
    if (hasDealerButton) {
        const dealerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rDealer * 0.90, 0],
            [L.rDealer, L.dealerH * 0.18],
            [L.rDealer, L.dealerH * 0.82],
            [L.rDealer * 0.90, L.dealerH],
            [0, L.dealerH]
        ], 18));
        const dealerMesh = markNamedPart(makeMesh('dealer_button_puck', dealerGeo, matDealer));
        dealerMesh.position.set(L.dealerX, L.baizeY, L.dealerZ);
        animGroup.add(dealerMesh);
        dealerGeo.dispose();

        const dealerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rDealer * 0.96, L.dealerH * 0.24],
            [L.rDealer + 0.0038 * S, L.dealerH * 0.28],
            [L.rDealer + 0.0038 * S, L.dealerH * 0.72],
            [L.rDealer * 0.96, L.dealerH * 0.76]
        ], 18));
        const dealerRing = makeMesh('dealer_brass_rim', dealerRingGeo, matBrass);
        dealerRing.position.set(L.dealerX, L.baizeY, L.dealerZ);
        animGroup.add(dealerRing);
        dealerRingGeo.dispose();

        const dDia = L.rDealer * 1.54;
        mountSurfaceDecal('dealer_top_decal', dealerMesh, matDecalDealer, [dDia, dDia], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });
    }

    addSocket('pickup_center', animGroup, [0, L.pickupY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_poker_chip_stack_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}