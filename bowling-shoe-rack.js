// Asset: bowling_shoe_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Retro bowling alley rental shoe rack with multi-tier cubbies, sculpted vinyl shoes,
// pull-out return bin drawer (prismatic_slide), illuminated marquee, and spray caddy.

export const meta = {
    id: 'bowling_shoe_rack',
    name: 'Bowling Shoe Rack',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bowling', 'shoe_rack', 'furniture', 'retail', 'retro_alley', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_alley', options: ['retro_alley', 'midnight_neon', 'classic_maple'] },
        rackColumns: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasTopSignboard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Alley Rack', values: { colorway: 'retro_alley', rackColumns: 4, shelfTiers: 3, hasTopSignboard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lane Rack', values: { colorway: 'classic_maple', rackColumns: 3, shelfTiers: 2, hasTopSignboard: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Alley Full Rack', values: { colorway: 'retro_alley', rackColumns: 5, shelfTiers: 4, hasTopSignboard: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cosmic Bowl Night', values: { colorway: 'midnight_neon', rackColumns: 4, shelfTiers: 3, hasTopSignboard: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Maple Counter', values: { colorway: 'classic_maple', rackColumns: 5, shelfTiers: 3, hasTopSignboard: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bowling_ball_rack', 'bowling_rental_counter', 'bowling_alley_bench', 'bowling_pin_setter_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['retro_alley', 'midnight_neon', 'classic_maple'], 'retro_alley');
    const rackColumns = clampInt(options.rackColumns, 3, 5, 4);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasTopSignboard = options.hasTopSignboard !== undefined ? Boolean(options.hasTopSignboard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, rackColumns, shelfTiers, hasTopSignboard, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        retro_alley: {
            wood: '#B87B44', trim: '#2B5B6C', chrome: '#C6D2DC', dark: '#2E343D',
            shoeA: '#C93B4B', shoeB: '#2F6FD6', cream: '#FFF4E0', sole: '#C79F70',
            glow: '#FF9E2C', bottle: '#7BD8F5', towel: '#3B8C5A', signBg: '#1E3A47'
        },
        midnight_neon: {
            wood: '#3E4554', trim: '#1F2430', chrome: '#B8C4D0', dark: '#181C24',
            shoeA: '#FF3B6B', shoeB: '#00B8D4', cream: '#E8EEF5', sole: '#8E7B64',
            glow: '#00E5FF', bottle: '#9E8CFF', towel: '#FF6B9D', signBg: '#161A2B'
        },
        classic_maple: {
            wood: '#D2A66E', trim: '#6E4726', chrome: '#D4A24C', dark: '#3A322C',
            shoeA: '#B83A3A', shoeB: '#3B7A57', cream: '#FFF6E5', sole: '#B88F5E',
            glow: '#FFB84D', bottle: '#8FD3F4', towel: '#C93B4B', signBg: '#4A2E1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_alley;

    const sideThick = 0.042 * S;
    const colW = 0.275 * S;
    const innerW = rackColumns * colW;
    const rackW = innerW + sideThick * 2;
    const rackD = 0.44 * S;
    const legH = 0.085 * S;
    const plinthH = 0.045 * S;
    const drawerBayH = 0.28 * S;
    const tierH = 0.255 * S;
    const shelfThick = 0.026 * S;
    const counterThick = 0.044 * S;
    const cubbyStartY = legH + plinthH + drawerBayH + shelfThick;
    const cubbyStackH = shelfTiers * tierH;
    const counterTopY = cubbyStartY + cubbyStackH + counterThick;

    const L = strictLayout({
        S, rackColumns, shelfTiers,
        sideThick, colW, innerW, rackW, rackD,
        legH, plinthH, drawerBayH, tierH, shelfThick, counterThick,
        cubbyStartY, cubbyStackH, counterTopY,
        backThick: 0.032 * S,
        dividerThick: 0.018 * S,
        drawerW: innerW - 0.028 * S,
        drawerH: drawerBayH - 0.032 * S,
        drawerD: rackD - 0.085 * S,
        drawerStroke: 0.26 * S,
        signH: 0.22 * S,
        signPostH: 0.14 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_rack_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02 });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', { color: pal.trim, roughness: 0.48, metalness: 0.04, microKind: 'rubber' });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_rack_dark', 'metal_hardware', { color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78 });
    const matShoeA = makeMat('mat_shoe_primary', 'cloth_accent', { color: pal.shoeA, roughness: 0.56, metalness: 0.02, microKind: 'leather' });
    const matShoeB = makeMat('mat_shoe_secondary', 'cloth_accent', { color: pal.shoeB, roughness: 0.56, metalness: 0.02, microKind: 'leather' });
    const matCream = makeMat('mat_shoe_cream', 'primary_surface', { color: pal.cream, roughness: 0.50, metalness: 0.02, microKind: 'leather' });
    const matSole = makeMat('mat_shoe_sole', 'secondary_trim', { color: pal.sole, roughness: 0.86, metalness: 0.01, microKind: 'rubber' });
    const matTowel = makeMat('mat_caddy_towel', 'cloth_accent', { color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matBottle = makeMat('mat_spray_bottle', 'glass_clear', {
        color: pal.bottle, roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_alley;
        if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
        if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
        if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.dark);
        if (matByName.mat_shoe_primary) matByName.mat_shoe_primary.color.set(p.shoeA);
        if (matByName.mat_shoe_secondary) matByName.mat_shoe_secondary.color.set(p.shoeB);
        if (matByName.mat_shoe_cream) matByName.mat_shoe_cream.color.set(p.cream);
        if (matByName.mat_shoe_sole) matByName.mat_shoe_sole.color.set(p.sole);
        if (matByName.mat_caddy_towel) matByName.mat_caddy_towel.color.set(p.towel);
        if (matByName.mat_spray_bottle) matByName.mat_spray_bottle.color.set(p.bottle);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rack_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_rack_glow, p.glow, 1.55);
        }
    });

    // ---- 1. Base Plinth & Turned Legs (Continuous Structural Continuity) ----
    const plinth = markNamedPart(makeMesh('rack_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.012 * S, L.plinthH, L.rackD - 0.012 * S, 0.010 * S, 2, L.smooth)), matTrim));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const legGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.016 * S],
        [0.020 * S, 0.022 * S], [0.024 * S, L.legH + 0.018 * S], [0, L.legH + 0.018 * S]
    ], 10);
    const padGeo = makeLatheProfile([
        [0, 0], [0.029 * S, 0], [0.029 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * (L.rackW * 0.5 - 0.085 * S);
            const lz = sz * (L.rackD * 0.5 - 0.075 * S);
            const leg = markNamedPart(makeMesh(`rack_leg_${tag}`, legGeo, matChrome));
            leg.position.set(lx, 0, lz);
            const pad = makeMesh(`rack_foot_pad_${tag}`, padGeo, matDark);
            pad.position.set(lx, 0, lz);
            animGroup.add(leg, pad);
        }
    }
    legGeo.dispose();
    padGeo.dispose();

    // ---- 2. Main Cabinet Side Walls, Lower Recessed Drawer Bay & Countertop ----
    const sideWallH = L.drawerBayH + L.shelfThick + L.cubbyStackH;
    const sideWallY = L.legH + L.plinthH + sideWallH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.innerW * 0.5 + L.sideThick * 0.5);
        const sideWall = markNamedPart(makeMesh(`rack_side_wall_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.sideThick, sideWallH, L.rackD, 0.010 * S, 2, L.smooth)), matWood));
        sideWall.position.set(sx, sideWallY, 0);
        const sideBumper = makeMesh(`rack_side_trim_${tag}`, makeRoundedBox(L.sideThick + 0.008 * S, sideWallH - 0.04 * S, 0.018 * S, 0.006 * S, 1, 2.5), matTrim);
        sideBumper.position.set(sx, sideWallY, L.rackD * 0.5 - 0.004 * S);
        animGroup.add(sideWall, sideBumper);
    }

    const drawerBayY = L.legH + L.plinthH + L.drawerBayH * 0.5;
    const drawerAlcove = markNamedPart(makeMesh('rack_drawer_alcove', makeRecessedPanel(L.innerW + 0.008 * S, L.drawerBayH + 0.008 * S, L.rackD - 0.016 * S, 0.016 * S, L.rackD - 0.055 * S, 0.005 * S, { upAxis: '+z' }), matDark));
    drawerAlcove.position.set(0, drawerBayY, 0);
    animGroup.add(drawerAlcove);

    const counterTop = markNamedPart(makeMesh('rack_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.counterThick, L.rackD + 0.032 * S, 0.014 * S, 2, L.smooth)), matWood));
    counterTop.position.set(0, L.counterTopY - L.counterThick * 0.5, 0.006 * S);
    const counterRail = makeMesh('rack_counter_edge_trim', makeRoundedBox(L.rackW + 0.042 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matChrome);
    counterRail.position.set(0, L.counterTopY - L.counterThick * 0.5, L.rackD * 0.5 + 0.018 * S);
    const underLedStrip = makeMesh('rack_under_counter_led', makeRoundedBox(L.innerW - 0.04 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.5), matGlow, false);
    underLedStrip.position.set(0, L.counterTopY - L.counterThick - 0.005 * S, L.rackD * 0.5 - 0.035 * S);
    animGroup.add(counterTop, counterRail, underLedStrip);

    // ---- 3. Back Panel with Recessed Frame, Louvered Vents & Bracing (Back 3/4 Polish) ----
    const backPanelH = L.cubbyStackH + L.drawerBayH + L.shelfThick;
    const backPanel = markNamedPart(makeMesh('rack_back_panel', makeRecessedPanel(L.innerW + 0.02 * S, backPanelH, L.backThick, 0.035 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matWood));
    backPanel.position.set(0, sideWallY, -L.rackD * 0.5 + L.backThick * 0.5 + 0.004 * S);
    animGroup.add(backPanel);

    const ventPlate = makeMesh('rack_rear_vent_plate', makeRoundedBox(L.innerW * 0.56, 0.16 * S, 0.012 * S, 0.004 * S, 1, 2.5), matDark);
    ventPlate.position.set(0, drawerBayY, -L.rackD * 0.5 - 0.002 * S);
    animGroup.add(ventPlate);
    for (let v = 0; v < 4; v++) {
        const slat = makeMesh(`rack_rear_louver_${v + 1}`, makeRoundedBox(L.innerW * 0.48, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matChrome);
        slat.position.set(0, drawerBayY - 0.045 * S + v * 0.030 * S, -L.rackD * 0.5 - 0.010 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    makeStrutBetween('rack_rear_brace_a', [-L.innerW * 0.44, L.cubbyStartY + 0.04 * S, -L.rackD * 0.5 - 0.006 * S], [L.innerW * 0.44, L.counterTopY - 0.08 * S, -L.rackD * 0.5 - 0.006 * S], 0.009 * S, matDark, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('rack_rear_brace_b', [L.innerW * 0.44, L.cubbyStartY + 0.04 * S, -L.rackD * 0.5 - 0.006 * S], [-L.innerW * 0.44, L.counterTopY - 0.08 * S, -L.rackD * 0.5 - 0.006 * S], 0.009 * S, matDark, { parent: animGroup, embed: 0.008 * S });

    // ---- 4. Cubby Shelves, Vertical Dividers & Size Tag Decals ----
    const shelfD = L.rackD - L.backThick - 0.016 * S;
    const shelfZ = L.backThick * 0.5;
    for (let t = 0; t < L.shelfTiers; t++) {
        const sy = L.cubbyStartY + t * L.tierH - L.shelfThick * 0.5;
        const shelf = markNamedPart(makeMesh(`rack_shelf_tier_${t + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.shelfThick, shelfD, 0.006 * S, 1, 2.5)), matWood));
        shelf.position.set(0, sy, shelfZ);
        const lip = makeMesh(`rack_shelf_lip_${t + 1}`, makeRoundedBox(L.innerW - 0.004 * S, L.shelfThick + 0.008 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
        lip.position.set(0, sy + 0.002 * S, L.rackD * 0.5 - 0.005 * S);
        animGroup.add(shelf, lip);

        const baseSize = 5 + t * 2;
        const decalSizeStrip = makeCanvasDecal(`decal_size_tier_${t + 1}`, (ctx, w, h) => {
            ctx.fillStyle = pal.signBg;
            ctx.fillRect(0, 0, w, h);
            const cellW = w / L.rackColumns;
            ctx.font = 'bold 34px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let c = 0; c < L.rackColumns; c++) {
                const cx = (c + 0.5) * cellW;
                ctx.fillStyle = '#FFF6E5';
                ctx.fillRect(cx - 42, 8, 84, h - 16);
                ctx.fillStyle = '#1E242B';
                const sizeLabel = `SZ ${baseSize + c}`;
                ctx.fillText(sizeLabel, cx, h * 0.52, 76);
            }
        }, { width: 512, height: 64, roughness: 0.45 });
        mountSurfaceDecal(`rack_size_decal_${t + 1}`, lip, decalSizeStrip, [L.innerW - 0.02 * S, L.shelfThick + 0.002 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    }

    for (let c = 1; c < L.rackColumns; c++) {
        const dx = -L.innerW * 0.5 + c * L.colW;
        const div = makeMesh(`rack_divider_${c}`, makeRoundedBox(L.dividerThick, L.cubbyStackH, shelfD - 0.018 * S, 0.005 * S, 1, 2.5), matWood);
        div.position.set(dx, L.cubbyStartY + L.cubbyStackH * 0.5, shelfZ - 0.006 * S);
        animGroup.add(div);
    }

    // ---- 5. Sculpted Rental Bowling Shoes (Shared Geometries for Tight Tri Budget) ----
    const shoeW = 0.082 * S;
    const shoeL = 0.235 * S;
    const soleH = 0.022 * S;
    const upperH = 0.068 * S;
    const geoSole = makeRoundedBox(shoeW, soleH, shoeL, 0.008 * S, 1, 2.4);
    const geoHeel = makeRoundedBox(shoeW * 0.96, upperH, shoeL * 0.54, 0.014 * S, 1, 2.3);
    const geoToe = makeRoundedBox(shoeW * 0.94, upperH * 0.68, shoeL * 0.48, 0.016 * S, 1, 2.2);
    const geoStripe = makeRoundedBox(shoeW * 0.99, upperH * 0.32, 0.036 * S, 0.006 * S, 1, 2.4);

    const buildBowlingShoe = (namePrefix, parentNode, px, py, pz, yawRad, matMain, matToe) => {
        const shoeGrp = makeGroup(namePrefix);
        shoeGrp.position.set(px, py, pz);
        shoeGrp.rotation.y = yawRad;

        const sole = makeMesh(`${namePrefix}_sole`, geoSole, matSole);
        sole.position.set(0, soleH * 0.5, 0);
        const heel = makeMesh(`${namePrefix}_heel`, geoHeel, matMain);
        heel.position.set(0, soleH + upperH * 0.44, -shoeL * 0.21);
        const toe = makeMesh(`${namePrefix}_toe`, geoToe, matToe);
        toe.position.set(0, soleH + upperH * 0.30, shoeL * 0.24);
        const stripe = makeMesh(`${namePrefix}_stripe`, geoStripe, matCream);
        stripe.position.set(0, soleH + upperH * 0.46, 0.01 * S);

        shoeGrp.add(sole, heel, toe, stripe);
        parentNode.add(shoeGrp);
        return shoeGrp;
    };

    for (let t = 0; t < L.shelfTiers; t++) {
        const floorY = L.cubbyStartY + t * L.tierH;
        for (let c = 0; c < L.rackColumns; c++) {
            // Leave 1-2 cubbies empty for lived-in rental counter realism
            if ((t === L.shelfTiers - 1 && c === L.rackColumns - 1) || (L.rackColumns >= 5 && t === 0 && c === 2)) continue;
            const cx = -L.innerW * 0.5 + (c + 0.5) * L.colW;
            const cz = shelfZ + 0.02 * S;
            const isAlt = (t + c) % 2 === 1;
            const mMain = isAlt ? matShoeB : matShoeA;
            const mToe = isAlt ? matShoeA : matCream;
            const jitterL = (rand() - 0.5) * 0.08;
            const jitterR = (rand() - 0.5) * 0.08;
            buildBowlingShoe(`shoe_t${t + 1}_c${c + 1}_l`, animGroup, cx - 0.052 * S, floorY - 0.002 * S, cz + 0.008 * S, jitterL, mMain, mToe);
            buildBowlingShoe(`shoe_t${t + 1}_c${c + 1}_r`, animGroup, cx + 0.052 * S, floorY - 0.002 * S, cz - 0.006 * S, jitterR, mMain, mToe);
        }
    }

    // ---- 6. Articulated Lower Shoe-Return Bin Drawer (Prismatic Slide) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_return_pivot', animGroup, [0, drawerBayY, L.rackD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_return_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('drawer_return_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('drawer_return_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.026 * S, 0.008 * S, 2, L.smooth)), matTrim);
    drawerFront.position.set(0, 0, 0.006 * S);

    const handleBar = makeMesh('drawer_return_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matChrome);
    handleBar.position.set(0, L.drawerH * 0.18, 0.034 * S);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`drawer_handle_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5), matChrome);
        post.position.set(sgn * 0.095 * S, L.drawerH * 0.18, 0.022 * S);
        drawerOff.add(post);
    }
    drawerOff.add(drawerBox, drawerFront, handleBar);

    const decalReturn = makeCanvasDecal('decal_shoe_return', (ctx, w, h) => {
        ctx.fillStyle = pal.cream;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.shoeA;
        ctx.lineWidth = 6;
        ctx.strokeRect(5, 5, w - 10, h - 10);
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHOE RETURN', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.38 });
    mountSurfaceDecal('drawer_return_plaque', drawerFront, decalReturn, [0.24 * S, 0.056 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.055 * S], conformToSurface: 'auto', parent: drawerOff
    });

    // Two returned shoes tossed inside the drawer cavity
    const drawerFloorY = -L.drawerH * 0.30;
    buildBowlingShoe('returned_shoe_1', drawerOff, -0.14 * S, drawerFloorY, -L.drawerD * 0.46, 0.36, matShoeA, matCream);
    buildBowlingShoe('returned_shoe_2', drawerOff, 0.12 * S, drawerFloorY, -L.drawerD * 0.52, -0.52, matShoeB, matShoeA);

    geoSole.dispose();
    geoHeel.dispose();
    geoToe.dispose();
    geoStripe.dispose();

    // ---- 7. Top Illuminated Marquee Signboard & Asymmetric Sanitize Spray Caddy ----
    if (hasTopSignboard) {
        const signW = L.rackW * 0.72;
        const signCenterY = L.counterTopY + L.signPostH + L.signH * 0.5;
        const signZ = -L.rackD * 0.16;

        const postGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S],
            [0.013 * S, 0.018 * S], [0.013 * S, L.signPostH + 0.03 * S], [0, L.signPostH + 0.03 * S]
        ], 10);
        for (const sgn of [-1, 1]) {
            const p = makeMesh(`marquee_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matChrome);
            p.position.set(sgn * (signW * 0.36), L.counterTopY - 0.006 * S, signZ);
            animGroup.add(p);
        }
        postGeo.dispose();

        const signBox = markNamedPart(makeMesh('marquee_sign_housing', bakeConvexEdgeHighlight(makeRoundedBox(signW, L.signH, 0.072 * S, 0.018 * S, 2, L.smooth)), matTrim));
        signBox.position.set(0, signCenterY, signZ);
        const signGlowRim = makeMesh('marquee_neon_strip', makeRoundedBox(signW - 0.03 * S, 0.016 * S, 0.078 * S, 0.005 * S, 1, 2.5), matGlow, false);
        signGlowRim.position.set(0, signCenterY + L.signH * 0.5 - 0.012 * S, signZ);
        animGroup.add(signBox, signGlowRim);

        const decalMarquee = makeCanvasDecal('decal_rental_marquee', (ctx, w, h) => {
            ctx.fillStyle = pal.signBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.glow;
            ctx.lineWidth = 8;
            ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = '#FFF6E5';
            ctx.font = 'bold 54px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('RENTAL SHOES', w * 0.5, h * 0.42, w - 60);
            ctx.fillStyle = pal.glow;
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText('SIZES 5 - 13  •  SANITIZED', w * 0.5, h * 0.78, w - 60);
        }, { width: 512, height: 128, roughness: 0.32, nightEmissive: pal.glow, nightEmissiveIntensity: 0.45 });
        mountSurfaceDecal('marquee_front_decal', signBox, decalMarquee, [signW - 0.04 * S, L.signH - 0.036 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Asymmetric hero prop: Sanitize spray bottle & rolled towel caddy on right side of countertop
        const caddyX = L.rackW * 0.34;
        const caddyZ = 0.075 * S;
        const caddyTray = makeMesh('sanitize_caddy_tray', makeRecessedPanel(0.22 * S, 0.026 * S, 0.14 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matDark);
        caddyTray.position.set(caddyX, L.counterTopY + 0.011 * S, caddyZ);
        animGroup.add(caddyTray);

        const bottleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.035 * S, 0.02 * S], [0.033 * S, 0.11 * S],
            [0.016 * S, 0.145 * S], [0.016 * S, 0.165 * S], [0, 0.165 * S]
        ], 10);
        const bottle = markNamedPart(makeMesh('sanitize_spray_bottle', bottleGeo, matBottle));
        bottle.position.set(caddyX - 0.042 * S, L.counterTopY + 0.008 * S, caddyZ);
        bottleGeo.dispose();

        const nozzleHead = makeMesh('sanitize_spray_nozzle', makeRoundedBox(0.030 * S, 0.032 * S, 0.068 * S, 0.008 * S, 1, 2.4), matCream);
        nozzleHead.position.set(caddyX - 0.042 * S, L.counterTopY + 0.184 * S, caddyZ + 0.012 * S);
        const trigger = makeMesh('sanitize_spray_trigger', makeRoundedBox(0.010 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.4), matShoeA);
        trigger.position.set(caddyX - 0.042 * S, L.counterTopY + 0.166 * S, caddyZ + 0.032 * S);
        trigger.rotation.x = 0.35;

        const towelGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.038 * S, 0.045 * S], [0.036 * S, 0.092 * S], [0, 0.092 * S]
        ], 10);
        const towel = makeMesh('sanitize_rolled_towel', towelGeo, matTowel);
        towel.position.set(caddyX + 0.042 * S, L.counterTopY + 0.048 * S, caddyZ);
        towel.rotation.z = Math.PI * 0.5;
        towel.rotation.y = 0.22;
        towelGeo.dispose();

        animGroup.add(bottle, nozzleHead, trigger, towel);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    for (let s = 0; s < 3; s++) {
        const sx = (s - 1) * L.colW;
        addSocket(`slot_${s + 1}`, animGroup, [sx, L.cubbyStartY + L.tierH, shelfZ + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(animGroup, { name: 'col_shoe_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_return_drawer', type: 'box', parentNode: drawerOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}