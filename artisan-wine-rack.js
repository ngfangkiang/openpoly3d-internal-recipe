// Asset: artisan_wine_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'artisan_wine_rack',
    name: 'Artisan Wine Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['wine_rack', 'furniture', 'interior', 'cabinet', 'cellar', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'cellar_oak', 'bistro_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.12, step: 0.08 },
        rackTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasStemwareHutch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Walnut Cellar Rack',
            values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.90, rackTiers: 4, hasStemwareHutch: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Sideboard Rack',
            values: { colorway: 'cellar_oak', accentColor: '', widthSpan: 0.72, rackTiers: 3, hasStemwareHutch: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Grand Sommelier Cellar',
            values: { colorway: 'bistro_noir', accentColor: '', widthSpan: 1.12, rackTiers: 5, hasStemwareHutch: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Candlelit Tasting Cellar',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.96, rackTiers: 4, hasStemwareHutch: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Open Bistro Rack',
            values: { colorway: 'cellar_oak', accentColor: '#FFD166', widthSpan: 0.84, rackTiers: 5, hasStemwareHutch: false, openAmount: 0.2, nightMode: false }
        }
    },
    relatedAssets: ['oak_bar_stool', 'vintage_wine_barrel', 'artisan_dining_table', 'brass_corkscrew_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'cellar_oak', 'bistro_noir'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.72, 1.12, 0.90);
    const rackTiers = clampInt(options.rackTiers, 3, 5, 4);
    const hasStemwareHutch = options.hasStemwareHutch !== undefined ? Boolean(options.hasStemwareHutch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, rackTiers, hasStemwareHutch, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: {
            wood: '#7A4D2B', woodDark: '#53321A', stone: '#E9E1D4', brass: '#D4A24C',
            iron: '#323842', bottleA: '#244A32', bottleB: '#4A1F28', wine: '#6E1423',
            foil: '#C93B4B', cork: '#C8A16B', glow: '#FF9E2C'
        },
        cellar_oak: {
            wood: '#B6844E', woodDark: '#7C532A', stone: '#F1ECE2', brass: '#C89B45',
            iron: '#3C424B', bottleA: '#2B5939', bottleB: '#5B341E', wine: '#7A1A2B',
            foil: '#D4A24C', cork: '#D2AE78', glow: '#FFD166'
        },
        bistro_noir: {
            wood: '#3A3E46', woodDark: '#262A31', stone: '#D5D8DD', brass: '#D8AB54',
            iron: '#20242B', bottleA: '#1F4B36', bottleB: '#3E1D2A', wine: '#8C1D35',
            foil: '#C93B4B', cork: '#C49D68', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = roleProfile.smoothness || 2.45;
    const legH = 0.14;
    const plinthH = 0.055;
    const tierPitch = 0.145;
    const bayH = rackTiers * tierPitch + 0.05;
    const drawerH = 0.125;
    const topThick = 0.044;
    const baseBottomY = legH;
    const bayBotY = baseBottomY + plinthH;
    const bayTopY = bayBotY + bayH;
    const drawerCenterY = bayTopY + drawerH * 0.5 + 0.018;
    const counterY = bayTopY + drawerH + 0.036 + topThick;
    const hutchH = 0.44;
    const hutchTopY = counterY + hutchH;
    const bottleCols = Math.max(4, Math.min(7, Math.floor((widthSpan - 0.16) / 0.135)));

    const L = strictLayout({
        rackW: widthSpan,
        rackD: 0.42,
        stileW: 0.052,
        legH,
        plinthH,
        tierPitch,
        bayH,
        bayBotY,
        bayTopY,
        drawerH,
        drawerW: widthSpan - 0.13,
        drawerD: 0.34,
        drawerCenterY,
        drawerStroke: 0.24,
        topThick,
        counterY,
        hutchH,
        hutchTopY,
        innerW: widthSpan - 0.12,
        bottleCols,
        rBottle: 0.041,
        bottleLen: 0.295
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matBottleA = makeMat('mat_bottle_emerald', 'primary_surface', {
        color: pal.bottleA, roughness: 0.14, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matBottleB = makeMat('mat_bottle_burgundy', 'primary_surface', {
        color: pal.bottleB, roughness: 0.14, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matFoil = makeMat('mat_bottle_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.32, metalness: 0.46, hdrMetalness: 0.78
    });
    const matCork = makeMat('mat_rack_cork', 'secondary_trim', {
        color: pal.cork, roughness: 0.88, metalness: 0.01, microKind: 'cork'
    });
    const matWine = makeMat('mat_wine_liquid', 'primary_surface', {
        color: pal.wine, roughness: 0.12, metalness: 0.06
    });
    const matGlass = makeMat('mat_stemware_glass', 'glass_clear', {
        color: '#E8F6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cellar_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cellar_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B1D12';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6DFB0';
        ctx.font = 'bold 38px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAND CRU CELLAR', w * 0.5, h * 0.40, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('EST. 1894 · RESERVE', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 160, roughness: 0.32, metalness: 0.40, transparent: false });

    const matLabelDecal = makeCanvasDecal('mat_wine_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EFE0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8C2332';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#7A1C28';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.34, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2E2118';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHATEAU', w * 0.5, h * 0.62, w - 40);
        ctx.fillStyle = '#8C2332';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('1986', w * 0.5, h * 0.80, w - 40);
    }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
        if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
        if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
        if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
        if (matByName.mat_bottle_emerald) matByName.mat_bottle_emerald.color.set(p.bottleA);
        if (matByName.mat_bottle_burgundy) matByName.mat_bottle_burgundy.color.set(p.bottleB);
        if (matByName.mat_bottle_foil) matByName.mat_bottle_foil.color.set(p.foil);
        if (matByName.mat_cellar_led) {
            matByName.mat_cellar_led.color.set(g);
            setDayEmissive(matByName.mat_cellar_led, g, 0.22);
            setNightEmissive(matByName.mat_cellar_led, g, 1.45);
        }
    });

    // 1. Turned Floor Legs, Brass Ferrules & Continuous Plinth Apron
    const legGeo = makeLatheProfile([
        [0, 0], [0.017, 0], [0.021, 0.032], [0.029, L.legH * 0.72], [0.032, L.legH + 0.016], [0, L.legH + 0.016]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0185, 0], [0.0225, 0.038], [0, 0.038]
    ], 10);
    const legOffX = L.rackW * 0.5 - 0.065;
    const legOffZ = L.rackD * 0.5 - 0.055;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matWoodDark));
            leg.position.set(sx * legOffX, 0, sz * legOffZ);
            const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legOffX, 0, sz * legOffZ);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `rack_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legOffX, 0.068, -legOffZ],
            [sx * legOffX, 0.068, legOffZ],
            0.013, matIron, { parent: animGroup, embed: 0.014 }
        );
    }
    makeStrutBetween('rack_rear_stretcher', [-legOffX, 0.068, -legOffZ], [legOffX, 0.068, -legOffZ], 0.013, matIron, { parent: animGroup, embed: 0.014 });
    legGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh(
        'rack_lower_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW, L.plinthH, L.rackD, 0.012, 2, smoothVal)),
        matWoodDark
    ));
    plinthMesh.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    // 2. Main Cabinet Carcass: Side Wainscoting Panels, Corner Stiles & Detailed Back Panel
    const carcassH = L.counterY - L.topThick - L.bayBotY;
    const carcassCenterY = L.bayBotY + carcassH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = markNamedPart(makeMesh(
            `rack_side_panel_${tag}`,
            makeRecessedPanel(0.036, carcassH + 0.014, L.rackD - 0.036, 0.042, 0.014, 0.006, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matWood
        ));
        sidePanel.position.set(sgn * (L.rackW * 0.5 - 0.022), carcassCenterY, 0);
        animGroup.add(sidePanel);

        const frontStile = makeMesh(
            `rack_front_stile_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, carcassH + 0.016, 0.042, 0.010, 2, smoothVal)),
            matWoodDark
        );
        frontStile.position.set(sgn * (L.rackW * 0.5 - L.stileW * 0.5), carcassCenterY, L.rackD * 0.5 - 0.021);
        animGroup.add(frontStile);

        const bracketTop = makeMesh(`rack_corner_bracket_${tag}`, makeRoundedBox(0.034, 0.034, 0.048, 0.005, 1, 2.5), matBrass);
        bracketTop.position.set(sgn * (L.rackW * 0.5 - 0.024), L.bayTopY + 0.004, L.rackD * 0.5 - 0.022);
        animGroup.add(bracketTop);
    }

    const backPanel = markNamedPart(makeMesh(
        'rack_rear_wainscot',
        makeRecessedPanel(L.rackW - 0.056, carcassH + 0.010, 0.034, 0.052, 0.015, 0.006, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, carcassCenterY, -L.rackD * 0.5 + 0.017);
    animGroup.add(backPanel);

    for (let v = 0; v < 4; v++) {
        const ventSlat = makeMesh(`rack_rear_vent_slat_${v + 1}`, makeRoundedBox(L.innerW * 0.62, 0.016, 0.014, 0.004, 1, 2.5), matBrass);
        ventSlat.position.set(0, L.bayBotY + L.bayH * 0.25 + v * 0.046, -L.rackD * 0.5 - 0.004);
        ventSlat.rotation.x = 0.24;
        animGroup.add(ventSlat);
    }

    const midDivider = markNamedPart(makeMesh(
        'rack_drawer_shelf',
        makeRoundedBox(L.innerW + 0.02, 0.026, L.rackD - 0.044, 0.006, 1, 2.5),
        matWoodDark
    ));
    midDivider.position.set(0, L.bayTopY + 0.005, 0);
    animGroup.add(midDivider);

    // 3. Wine Bottle Rack Tiers, Scalloped Cradle Rails & Horizontal Vintage Bottles
    const bottleGeo = makeLatheProfile([
        [0, 0],
        [L.rBottle * 0.92, 0],
        [L.rBottle, 0.014],
        [L.rBottle, 0.175],
        [L.rBottle * 0.86, 0.205],
        [L.rBottle * 0.38, 0.238],
        [L.rBottle * 0.35, 0.282],
        [L.rBottle * 0.42, 0.292],
        [L.rBottle * 0.34, L.bottleLen],
        [0, L.bottleLen]
    ], 10);
    const foilGeo = makeLatheProfile([
        [0, 0.244],
        [L.rBottle * 0.39, 0.244],
        [L.rBottle * 0.37, 0.282],
        [L.rBottle * 0.435, 0.292],
        [L.rBottle * 0.36, L.bottleLen + 0.002],
        [0, L.bottleLen + 0.002]
    ], 8);

    const colSpan = L.innerW - 0.08;
    const colStep = L.bottleCols > 1 ? colSpan / (L.bottleCols - 1) : 0;
    const shelfFrontZ = L.rackD * 0.5 - 0.085;
    const shelfRearZ = -L.rackD * 0.5 + 0.095;

    for (let t = 0; t < rackTiers; t++) {
        const railY = L.bayBotY + 0.032 + t * L.tierPitch;
        const frontRail = markNamedPart(makeMesh(
            `rack_tier_rail_f_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016, 0.024, 0.026, 0.006, 1, 2.5)),
            matWood
        ));
        frontRail.position.set(0, railY, shelfFrontZ);
        const rearRail = makeMesh(
            `rack_tier_rail_b_${t + 1}`,
            makeRoundedBox(L.innerW + 0.016, 0.026, 0.024, 0.005, 1, 2.5),
            matWoodDark
        );
        rearRail.position.set(0, railY + 0.004, shelfRearZ);
        animGroup.add(frontRail, rearRail);

        const trimRod = makeMesh(`rack_tier_brass_rod_${t + 1}`, makeRoundedBox(L.innerW + 0.01, 0.007, 0.007, 0.003, 1, 2.5), matBrass);
        trimRod.position.set(0, railY, shelfFrontZ + 0.015);
        animGroup.add(trimRod);

        for (let c = 0; c < L.bottleCols; c++) {
            const bx = -colSpan * 0.5 + c * colStep;
            const saddleL = makeMesh(`rack_saddle_${t + 1}_${c + 1}`, makeRoundedBox(0.012, 0.018, 0.022, 0.004, 1, 2.5), matWoodDark);
            saddleL.position.set(bx + (c < L.bottleCols - 1 ? colStep * 0.5 : -colStep * 0.5), railY + 0.014, shelfFrontZ);
            if (c < L.bottleCols - 1) animGroup.add(saddleL);

            const skipSlot = (t === rackTiers - 1 && c === L.bottleCols - 1) || (t === 1 && c === 0 && rackTiers >= 4);
            if (skipSlot) continue;

            const isBurgundy = ((t * 3 + c) % 3) === 0;
            const bMesh = makeMesh(`wine_bottle_${t + 1}_${c + 1}`, bottleGeo, isBurgundy ? matBottleB : matBottleA);
            bMesh.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06);
            bMesh.position.set(bx, railY + L.rBottle + 0.006, shelfRearZ - 0.045);

            const fMesh = makeMesh(`wine_foil_${t + 1}_${c + 1}`, foilGeo, isBurgundy ? matBrass : matFoil);
            fMesh.rotation.copy(bMesh.rotation);
            fMesh.position.copy(bMesh.position);
            animGroup.add(bMesh, fMesh);
        }
    }

    // 4. Sliding Sommelier Accessory Drawer (prismatic_slide + Zeroed Pivot)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerCenterY, L.rackD * 0.5 - 0.022], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'rack_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH - 0.010, L.drawerD, 0.018, L.drawerH * 0.72, 0.005, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, -0.004, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'rack_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018, L.drawerH + 0.006, 0.024, 0.008, 2, smoothVal)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.008);
    drawerOff.add(drawerBox, drawerFront);

    for (const sgn of [-1, 1]) {
        const pull = makeMesh(`rack_drawer_pull_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.022, 0.024, 0.007, 2, 2.5)), matBrass);
        pull.position.set(sgn * (L.drawerW * 0.26), 0, 0.028);
        drawerOff.add(pull);
    }

    const corkGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.042], [0, 0.042]], 8);
    for (let k = 0; k < 3; k++) {
        const ck = makeMesh(`drawer_cork_${k + 1}`, corkGeo, matCork);
        ck.position.set(-L.drawerW * 0.24 + k * 0.036, -L.drawerH * 0.24, -L.drawerD * 0.35 + (k % 2) * 0.028);
        ck.rotation.set(Math.PI * 0.5, 0.25 * k, 0.15);
        drawerOff.add(ck);
    }
    const corkscrewBody = makeMesh('drawer_corkscrew_handle', makeRoundedBox(0.11, 0.018, 0.022, 0.006, 1, 2.5), matBrass);
    corkscrewBody.position.set(L.drawerW * 0.16, -L.drawerH * 0.25, -L.drawerD * 0.38);
    corkscrewBody.rotation.y = 0.22;
    drawerOff.add(corkscrewBody);
    corkGeo.dispose();

    // Brass Cellar Plaque mounted cleanly on front lower plinth
    const plaqueW = Math.min(0.28, L.rackW * 0.34);
    const plaqueH = 0.042;
    const plaqueFrame = markNamedPart(makeMesh('rack_plaque_frame', makeRoundedBox(plaqueW, plaqueH, 0.010, 0.003, 1, 2.5), matBrass));
    mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.002, [0, 0, 0], animGroup);
    mountSurfaceDecal('rack_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 5. Stone Serving Countertop + Hero Vintage Bottle & Tasting Glass
    const counterMesh = markNamedPart(makeMesh(
        'rack_serving_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.042, L.topThick, L.rackD + 0.038, 0.014, 2, smoothVal)),
        matStone
    ));
    counterMesh.position.set(0, L.counterY - L.topThick * 0.5, 0.004);
    animGroup.add(counterMesh);

    const heroBottleX = -L.rackW * 0.28;
    const heroBottleZ = 0.03;
    const heroBottle = markNamedPart(makeMesh('counter_hero_bottle', bottleGeo, matBottleA));
    heroBottle.position.set(heroBottleX, L.counterY - 0.002, heroBottleZ);
    heroBottle.rotation.y = 0.28;
    const heroFoil = makeMesh('counter_hero_foil', foilGeo, matFoil);
    heroFoil.position.copy(heroBottle.position);
    animGroup.add(heroBottle, heroFoil);

    mountSurfaceDecal('hero_bottle_label', heroBottle, matLabelDecal, [0.056, 0.072], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.025], conformToSurface: 'auto'
    });

    const glassGeo = makeLatheProfile([
        [0, 0], [0.034, 0], [0.034, 0.006], [0.006, 0.014], [0.005, 0.095],
        [0.018, 0.110], [0.038, 0.145], [0.034, 0.195], [0.030, 0.195],
        [0.033, 0.146], [0.015, 0.114], [0, 0.110]
    ], 10);
    const coaster = makeMesh('counter_coaster', makeLatheProfile([[0, 0], [0.048, 0], [0.048, 0.008], [0, 0.008]], 12), matCork);
    coaster.position.set(heroBottleX + 0.125, L.counterY - 0.001, heroBottleZ + 0.045);
    const tastingGlass = markNamedPart(makeMesh('counter_tasting_glass', glassGeo, matGlass));
    tastingGlass.position.set(heroBottleX + 0.125, L.counterY + 0.006, heroBottleZ + 0.045);
    const winePool = makeMesh('counter_wine_liquid', makeLatheProfile([[0, 0.114], [0.028, 0.132], [0.031, 0.146], [0, 0.146]], 10), matWine);
    winePool.position.copy(tastingGlass.position);
    animGroup.add(coaster, tastingGlass, winePool);

    // 6. Optional Overhead Stemware Hutch, Hanging Wine Glasses & Cellar LED Strip
    if (hasStemwareHutch) {
        const postH = L.hutchH - 0.034;
        const postY = L.counterY + postH * 0.5 - 0.006;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(
                `hutch_post_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.044, postH + 0.012, 0.044, 0.009, 2, smoothVal)),
                matWoodDark
            ));
            post.position.set(sgn * (L.rackW * 0.5 - 0.038), postY, -L.rackD * 0.5 + 0.046);
            const railArm = makeMesh(
                `hutch_corbel_${tag}`,
                makeRoundedBox(0.036, 0.046, L.rackD * 0.72, 0.008, 1, 2.5),
                matWood
            );
            railArm.position.set(sgn * (L.rackW * 0.5 - 0.038), L.hutchTopY - 0.058, -0.02);
            animGroup.add(post, railArm);
        }

        const hutchBack = markNamedPart(makeMesh(
            'hutch_backboard',
            makeRecessedPanel(L.rackW - 0.09, postH - 0.02, 0.026, 0.036, 0.012, 0.005, { upAxis: '+z' }),
            matWood
        ));
        hutchBack.position.set(0, postY, -L.rackD * 0.5 + 0.032);

        const hutchCornice = markNamedPart(makeMesh(
            'hutch_cornice_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.046, 0.042, L.rackD * 0.86, 0.012, 2, smoothVal)),
            matWoodDark
        ));
        hutchCornice.position.set(0, L.hutchTopY - 0.021, -0.015);
        animGroup.add(hutchBack, hutchCornice);

        const ledBar = markNamedPart(makeMesh('hutch_cellar_led_bar', makeRoundedBox(L.innerW * 0.78, 0.012, 0.016, 0.004, 1, 2.5), matGlow, false));
        ledBar.position.set(0, L.hutchTopY - 0.046, -L.rackD * 0.5 + 0.072);
        animGroup.add(ledBar);

        const glassCount = Math.max(3, Math.min(5, Math.floor((L.innerW - 0.14) / 0.145)));
        const gSpan = (glassCount - 1) * 0.135;
        for (let g = 0; g < glassCount; g++) {
            const gx = -gSpan * 0.5 + g * 0.135;
            for (const rsgn of [-1, 1]) {
                const rackRail = makeMesh(`stem_rail_${g + 1}_${rsgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010, 0.012, L.rackD * 0.62, 0.003, 1, 2.5), matBrass);
                rackRail.position.set(gx + rsgn * 0.026, L.hutchTopY - 0.048, -0.015);
                animGroup.add(rackRail);
            }
            const hungGlass = makeMesh(`hutch_hanging_glass_${g + 1}`, glassGeo, matGlass);
            hungGlass.rotation.x = Math.PI;
            hungGlass.position.set(gx, L.hutchTopY - 0.046, 0.015);
            animGroup.add(hungGlass);
        }
    }

    bottleGeo.dispose();
    foilGeo.dispose();
    glassGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.counterY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.012, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, hasStemwareHutch ? L.hutchTopY : L.counterY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_wine_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}