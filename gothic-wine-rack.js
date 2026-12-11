// Asset: gothic_wine_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Gothic cathedral wine rack with pointed-arch crown, diamond bottle cradles, sliding tasting drawer, and twin wrought-iron cellar doors.

export const meta = {
    id: 'gothic_wine_rack',
    name: 'Gothic Wine Rack',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wine_storage', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['gothic', 'wine_rack', 'cabinet', 'furniture', 'cellar', 'wood', 'wrought_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_oak', options: ['obsidian_oak', 'cathedral_walnut', 'vampire_ebony'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.94, min: 0.78, max: 1.12, step: 0.08 },
        shelfTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasGothicCandelabra: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Cathedral Rack', values: { colorway: 'obsidian_oak', widthSpan: 0.94, shelfTiers: 4, hasGothicCandelabra: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cellar Rack', values: { colorway: 'cathedral_walnut', widthSpan: 0.78, shelfTiers: 3, hasGothicCandelabra: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Vintage Cellar', values: { colorway: 'cathedral_walnut', widthSpan: 1.12, shelfTiers: 5, hasGothicCandelabra: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Candlelit Midnight Cellar', values: { colorway: 'vampire_ebony', widthSpan: 1.02, shelfTiers: 4, hasGothicCandelabra: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Ebony Credenza', values: { colorway: 'vampire_ebony', widthSpan: 1.04, shelfTiers: 3, hasGothicCandelabra: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gothic_dining_table', 'gothic_candelabra_stand', 'cellar_oak_barrel', 'gothic_armchair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_oak', 'cathedral_walnut', 'vampire_ebony'], 'obsidian_oak');
    const widthSpan = clamp(options.widthSpan, 0.78, 1.12, 0.94);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasGothicCandelabra = options.hasGothicCandelabra !== undefined ? Boolean(options.hasGothicCandelabra) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasGothicCandelabra, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4);

    const PALETTES = {
        obsidian_oak: {
            wood: '#4A3326', woodDark: '#332219', iron: '#2C313A', brass: '#C89B4B',
            velvet: '#7B1E2E', bottleA: '#234D38', bottleB: '#5E1B28', glass: '#7FA8C4',
            wax: '#EFE4CE', glow: '#FF9E2C'
        },
        cathedral_walnut: {
            wood: '#6D482C', woodDark: '#4D311C', iron: '#3A342E', brass: '#D9AD52',
            velvet: '#8A2338', bottleA: '#3A5C30', bottleB: '#6E222E', glass: '#A2C4D8',
            wax: '#F5EBD6', glow: '#FFB347'
        },
        vampire_ebony: {
            wood: '#2B2630', woodDark: '#1C1820', iron: '#7C8796', brass: '#B88948',
            velvet: '#961C32', bottleA: '#3B182C', bottleB: '#1E3C38', glass: '#9C88B8',
            wax: '#E8DFD8', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_oak;

    const L = strictLayout({
        S,
        cabW: widthSpan * S,
        cabD: 0.44 * S,
        footH: 0.075 * S,
        plinthH: 0.085 * S,
        lowerCabH: 0.46 * S,
        drawerBandH: 0.145 * S,
        drawerH: 0.115 * S,
        drawerStroke: 0.26 * S,
        tierH: 0.155 * S,
        shelfTiers,
        rackH: shelfTiers * 0.155 * S + 0.05 * S,
        pilasterW: 0.068 * S,
        corniceH: 0.078 * S,
        archCrownH: 0.25 * S,
        rBottle: 0.036 * S,
        bottleLen: 0.28 * S,
        rFinial: 0.032 * S,
        rCandle: 0.014 * S
    });

    const yPlinthBase = L.footH - 0.010 * S;
    const yLowerBase = yPlinthBase + L.plinthH;
    const yDrawerBase = yLowerBase + L.lowerCabH;
    const yRackBase = yDrawerBase + L.drawerBandH;
    const yCorniceBase = yRackBase + L.rackH;
    const yCrownBase = yCorniceBase + L.corniceH;

    const matWood = makeMat('mat_gothic_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_gothic_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matBrass = makeMat('mat_antique_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_cellar_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBottleA = makeMat('mat_bottle_emerald', 'secondary_trim', {
        color: pal.bottleA, roughness: 0.14, metalness: 0.12, surfaceFinish: 'glossy'
    });
    const matBottleB = makeMat('mat_bottle_ruby', 'secondary_trim', {
        color: pal.bottleB, roughness: 0.14, metalness: 0.12, surfaceFinish: 'glossy'
    });
    const matGlass = makeMat('mat_stained_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCork = makeMat('mat_bottle_cork', 'secondary_trim', {
        color: '#C59A6B', roughness: 0.86, metalness: 0.01, microKind: 'cork'
    });
    const matWax = makeMat('mat_candle_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.46, metalness: 0.02
    });
    const matGlow = makeMat('mat_candle_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_cellar_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#8C6A32';
        ctx.lineWidth = 2;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#F2DCA6';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHATEAU NOIR', w * 0.5, h * 0.40, w - 44);
        ctx.font = '600 18px Georgia, serif';
        ctx.fillStyle = pal.brass;
        ctx.fillText('RESERVE · 1884', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42 });

    const roseDecalMat = makeCanvasDecal('mat_gothic_rose_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#241B26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 4;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, r * 0.16, 0, Math.PI * 2);
            ctx.fillStyle = i % 2 === 0 ? pal.velvet : pal.glass;
            ctx.fill();
            ctx.strokeStyle = pal.brass;
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = pal.brass;
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.46 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_oak;
        if (matByName.mat_gothic_wood) matByName.mat_gothic_wood.color.set(p.wood);
        if (matByName.mat_gothic_wood_dark) matByName.mat_gothic_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_antique_brass) matByName.mat_antique_brass.color.set(p.brass);
        if (matByName.mat_cellar_velvet) matByName.mat_cellar_velvet.color.set(p.velvet);
        if (matByName.mat_bottle_emerald) matByName.mat_bottle_emerald.color.set(p.bottleA);
        if (matByName.mat_bottle_ruby) matByName.mat_bottle_ruby.color.set(p.bottleB);
        if (matByName.mat_stained_glass) matByName.mat_stained_glass.color.set(p.glass);
        if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
        if (matByName.mat_candle_glow) {
            matByName.mat_candle_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_candle_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_candle_glow, p.glow, 1.65);
        }
    });

    // 1. Turned Gothic Feet & Stepped Base Plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.036 * S, 0.024 * S],
        [0.042 * S, 0.046 * S], [0.028 * S, 0.068 * S], [0.034 * S, L.footH], [0, L.footH]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(sx * (L.cabW * 0.5 - 0.07 * S), 0, sz * (L.cabD * 0.5 - 0.065 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthMain = markNamedPart(makeMesh('rack_plinth_base',
        makeRoundedBox(L.cabW + 0.05 * S, L.plinthH, L.cabD + 0.04 * S, 0.014 * S, 2, smooth), matWoodDark));
    plinthMain.position.set(0, yPlinthBase + L.plinthH * 0.5, 0);
    const plinthTrim = makeMesh('rack_plinth_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.02 * S, 0.024 * S, L.cabD + 0.02 * S, 0.008 * S, 2, smooth)), matBrass);
    plinthTrim.position.set(0, yLowerBase - 0.006 * S, 0);
    animGroup.add(plinthMain, plinthTrim);

    // 2. Lower Cellar Cabinet (True Recessed Cavity + Reserve Bottles + Twin Outward-Swinging Doors)
    const lowerShell = markNamedPart(makeMesh('lower_cabinet_shell',
        makeRecessedPanel(L.cabW, L.lowerCabH, L.cabD, 0.042 * S, L.cabD - 0.045 * S, 0.010 * S, { upAxis: '+z' }), matWood));
    lowerShell.position.set(0, yLowerBase + L.lowerCabH * 0.5, 0);
    animGroup.add(lowerShell);

    const lowerLiner = makeMesh('lower_cabinet_velvet_floor',
        makeRoundedBox(L.cabW - 0.10 * S, 0.016 * S, L.cabD - 0.09 * S, 0.004 * S, 1, 2.5), matVelvet);
    lowerLiner.position.set(0, yLowerBase + 0.046 * S, -0.008 * S);
    animGroup.add(lowerLiner);

    // Bottle geometry reused for upright reserve bottles & horizontal rack bottles
    const bottleGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.94, 0], [L.rBottle, 0.012 * S],
        [L.rBottle, L.bottleLen * 0.58], [L.rBottle * 0.72, L.bottleLen * 0.70],
        [L.rBottle * 0.36, L.bottleLen * 0.78], [L.rBottle * 0.34, L.bottleLen * 0.96],
        [L.rBottle * 0.42, L.bottleLen * 0.98], [L.rBottle * 0.36, L.bottleLen], [0, L.bottleLen]
    ], 10);
    const foilGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.38, 0], [L.rBottle * 0.38, 0.044 * S],
        [L.rBottle * 0.44, 0.048 * S], [0, 0.048 * S]
    ], 8);
    const corkGeo = makeLatheProfile([
        [0, 0], [L.rBottle * 0.28, 0], [L.rBottle * 0.30, 0.018 * S], [0, 0.018 * S]
    ], 8);

    for (let i = 0; i < 3; i++) {
        const bx = (-0.22 + i * 0.22) * L.cabW;
        const bz = -0.04 * S + (i % 2 === 0 ? -0.025 * S : 0.025 * S);
        const bMat = i % 2 === 0 ? matBottleA : matBottleB;
        const bMesh = makeMesh(`reserve_bottle_${i + 1}`, bottleGeo, bMat);
        bMesh.position.set(bx, yLowerBase + 0.052 * S, bz);
        const fMesh = makeMesh(`reserve_foil_${i + 1}`, foilGeo, i === 1 ? matVelvet : matBrass);
        fMesh.position.set(bx, yLowerBase + 0.052 * S + L.bottleLen * 0.80, bz);
        animGroup.add(bMesh, fMesh);
    }

    // Twin Outward-Swinging Gothic Cellar Doors
    const doorLeafW = (L.cabW - 0.105 * S) * 0.5;
    const doorLeafH = L.lowerCabH - 0.088 * S;
    const doorThick = 0.028 * S;
    const doorHingeX = L.cabW * 0.5 - 0.046 * S;
    const doorHingeZ = L.cabD * 0.5 - 0.012 * S;
    const doorY = yLowerBase + L.lowerCabH * 0.5;
    const doorSwingRad = openAmount * 1.48;

    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * doorHingeX, doorY, doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: isLeft ? { y: [0, 110] } : { y: [-110, 0] },
            defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, {
            rot: [0, isLeft ? doorSwingRad : -doorSwingRad, 0]
        });
        const leafCenterX = -sgn * (doorLeafW * 0.5);
        const dFrame = markNamedPart(makeMesh(`cellar_door_${tag}_frame`,
            makeRecessedPanel(doorLeafW, doorLeafH, doorThick, 0.036 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        dFrame.position.set(leafCenterX, 0, doorThick * 0.5);
        const dGlass = makeMesh(`cellar_door_${tag}_glass`,
            makeRoundedBox(doorLeafW - 0.078 * S, doorLeafH - 0.078 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
        dGlass.position.set(leafCenterX, 0, doorThick * 0.42);
        dOff.add(dFrame, dGlass);

        // Gothic wrought-iron vertical & diagonal trellis bars
        for (const barOff of [-0.24, 0, 0.24]) {
            const bx = leafCenterX + barOff * (doorLeafW - 0.08 * S);
            makeStrutBetween(`door_${tag}_bar_${Math.round((barOff + 0.3) * 10)}`,
                [bx, -doorLeafH * 0.38, doorThick * 0.72],
                [bx, doorLeafH * 0.38, doorThick * 0.72],
                0.006 * S, matIron, { parent: dOff, embed: 0.006 * S });
        }
        // Brass hinge straps & drop-ring pull
        for (const hy of [-doorLeafH * 0.30, doorLeafH * 0.30]) {
            const strap = makeMesh(`door_${tag}_hinge_${hy > 0 ? 'top' : 'bot'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5)), matBrass);
            strap.position.set(-sgn * 0.032 * S, hy, doorThick + 0.004 * S);
            dOff.add(strap);
        }
        const pullPlate = makeMesh(`door_${tag}_pull_plate`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
        pullPlate.position.set(-sgn * (doorLeafW - 0.038 * S), 0.02 * S, doorThick + 0.005 * S);
        const pullRing = makeMesh(`door_${tag}_pull_ring`,
            new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12), matBrass);
        pullRing.position.set(-sgn * (doorLeafW - 0.038 * S), 0.008 * S, doorThick + 0.016 * S);
        dOff.add(pullPlate, pullRing);
    }

    // 3. Mid-Level Sommelier Tasting Drawer (Prismatic Slide + True Upward Cavity)
    const drawerBand = markNamedPart(makeMesh('drawer_housing_band',
        makeRecessedPanel(L.cabW, L.drawerBandH, L.cabD, 0.038 * S, L.cabD - 0.05 * S, 0.008 * S, { upAxis: '+z' }), matWoodDark));
    drawerBand.position.set(0, yDrawerBase + L.drawerBandH * 0.5, 0);
    animGroup.add(drawerBand);

    const drawerW = L.cabW - 0.095 * S;
    const drawerD = L.cabD - 0.075 * S;
    const drawerY = yDrawerBase + L.drawerBandH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tasting_pivot', animGroup, [0, drawerY, L.cabD * 0.5 - 0.018 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tasting_offset', {
        pos: [0, 0, openAmount * L.drawerStroke]
    });
    const drawerBox = markNamedPart(makeMesh('tasting_drawer_box',
        makeRecessedPanel(drawerW, L.drawerH, drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -drawerD * 0.5);
    const drawerLiner = makeMesh('tasting_drawer_velvet',
        makeRoundedBox(drawerW - 0.048 * S, 0.010 * S, drawerD - 0.048 * S, 0.002 * S, 1, 2.5), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.32, -drawerD * 0.5);
    const drawerFront = makeMesh('tasting_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.026 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('tasting_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.030 * S);
    const corkscrewBar = makeMesh('drawer_corkscrew_handle',
        makeRoundedBox(0.085 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    corkscrewBar.position.set(-0.08 * S, -L.drawerH * 0.20, -drawerD * 0.42);
    corkscrewBar.rotation.y = 0.24;
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerPull, corkscrewBar);

    // Serving ledge separating drawer & open wine rack
    const serveLedge = markNamedPart(makeMesh('sommelier_serving_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.045 * S, 0.034 * S, L.cabD + 0.055 * S, 0.010 * S, 2, smooth)), matWood));
    serveLedge.position.set(0, yRackBase + 0.008 * S, 0.012 * S);
    animGroup.add(serveLedge);

    // 4. Upper Gothic Wine Rack Frame, Side Buttresses & Back Wainscoting (4-View Polish)
    const sideHeight = L.rackH;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.cabW * 0.5 - L.pilasterW * 0.5);
        const pilaster = markNamedPart(makeMesh(`rack_pilaster_${tag}`,
            makeRoundedBox(L.pilasterW, sideHeight, L.cabD - 0.02 * S, 0.012 * S, 2, smooth), matWood));
        pilaster.position.set(px, yRackBase + sideHeight * 0.5, 0);
        const buttressPts = [
            [0, 0], [0.042 * S, 0], [0.032 * S, sideHeight * 0.55],
            [0.018 * S, sideHeight * 0.92], [0, sideHeight]
        ];
        const buttressGeo = makeBeveledExtrude(buttressPts, 0.038 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 });
        const buttress = makeMesh(`rack_buttress_${tag}`, buttressGeo, matWoodDark);
        buttress.position.set(sgn * (L.cabW * 0.5 - 0.006 * S), yRackBase, 0.08 * S);
        if (sgn < 0) buttress.rotation.y = Math.PI;
        const ironBand = makeMesh(`rack_iron_band_${tag}`,
            makeRoundedBox(L.pilasterW + 0.016 * S, 0.026 * S, L.cabD + 0.006 * S, 0.005 * S, 1, 2.5), matIron);
        ironBand.position.set(px, yRackBase + sideHeight * 0.5, 0);
        animGroup.add(pilaster, buttress, ironBand);
        buttressGeo.dispose();
    }

    // Recessed Gothic Wainscoting Back Panel (-Z view polish)
    const backPanel = markNamedPart(makeMesh('rack_back_wainscoting',
        makeRecessedPanel(L.cabW - L.pilasterW * 1.4, sideHeight, 0.036 * S, 0.048 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
    backPanel.position.set(0, yRackBase + sideHeight * 0.5, -L.cabD * 0.5 + 0.022 * S);
    const backSpine = makeMesh('rack_back_center_batten',
        makeRoundedBox(0.044 * S, sideHeight - 0.04 * S, 0.018 * S, 0.004 * S, 1, 2.5), matWood);
    backSpine.position.set(0, yRackBase + sideHeight * 0.5, -L.cabD * 0.5 + 0.006 * S);
    animGroup.add(backPanel, backSpine);

    for (const sgn of [-1, 1]) {
        const bracket = makeMesh(`rack_wall_bracket_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.075 * S, 0.024 * S, 0.004 * S, 1, 2.5)), matIron);
        bracket.position.set(sgn * (L.cabW * 0.34), yCorniceBase - 0.06 * S, -L.cabD * 0.5 - 0.006 * S);
        animGroup.add(bracket);
    }

    // 5. Wine Bottle Shelf Tiers, Wrought-Iron Diamond Cradles & Vintage Bottles
    const innerW = L.cabW - L.pilasterW * 2 - 0.012 * S;
    const cols = widthSpan >= 1.02 ? 5 : (widthSpan <= 0.82 ? 3 : 4);
    const colSpacing = innerW / cols;

    for (let t = 0; t < L.shelfTiers; t++) {
        const shelfY = yRackBase + 0.034 * S + t * L.tierH;
        const shelfBarF = makeMesh(`wine_shelf_${t + 1}_front`,
            makeRoundedBox(innerW + 0.012 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, smooth), matWood);
        shelfBarF.position.set(0, shelfY, L.cabD * 0.24);
        const shelfBarB = makeMesh(`wine_shelf_${t + 1}_back`,
            makeRoundedBox(innerW + 0.012 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, smooth), matWoodDark);
        shelfBarB.position.set(0, shelfY, -L.cabD * 0.22);
        const ironRail = makeMesh(`wine_shelf_${t + 1}_iron_rail`,
            makeRoundedBox(innerW + 0.008 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matIron);
        ironRail.position.set(0, shelfY + 0.015 * S, L.cabD * 0.255);
        animGroup.add(shelfBarF, shelfBarB, ironRail);

        // Place bottles with deterministic sparse cellar charm
        for (let c = 0; c < cols; c++) {
            const cx = -innerW * 0.5 + (c + 0.5) * colSpacing;
            // Subtle wrought-iron cradle V-supports
            if (c < cols - 1) {
                const divX = cx + colSpacing * 0.5;
                makeStrutBetween(`cradle_div_${t}_${c}`,
                    [divX, shelfY + 0.006 * S, L.cabD * 0.22],
                    [divX, shelfY + L.tierH - 0.018 * S, L.cabD * 0.22],
                    0.0055 * S, matIron, { parent: animGroup, embed: 0.006 * S });
            }
            const skipSlot = (t === L.shelfTiers - 1 && c === cols - 1) || (t === 1 && c === 0 && cols >= 4);
            if (skipSlot) continue;

            const jitterYaw = (rand() - 0.5) * 0.06;
            const bMat = (t + c) % 2 === 0 ? matBottleA : matBottleB;
            const fMat = (t + c) % 3 === 0 ? matVelvet : matBrass;
            const by = shelfY + 0.011 * S + L.rBottle;
            const bzStart = -L.bottleLen * 0.44;

            const hBottle = makeMesh(`wine_bottle_t${t + 1}_c${c + 1}`, bottleGeo, bMat);
            hBottle.rotation.set(Math.PI * 0.5, jitterYaw, 0);
            hBottle.position.set(cx, by, bzStart);
            const hFoil = makeMesh(`wine_foil_t${t + 1}_c${c + 1}`, foilGeo, fMat);
            hFoil.rotation.set(Math.PI * 0.5, jitterYaw, 0);
            hFoil.position.set(cx, by, bzStart + L.bottleLen * 0.80);
            const hCork = makeMesh(`wine_cork_t${t + 1}_c${c + 1}`, corkGeo, matCork);
            hCork.rotation.set(Math.PI * 0.5, jitterYaw, 0);
            hCork.position.set(cx, by, bzStart + L.bottleLen * 0.96);
            animGroup.add(hBottle, hFoil, hCork);
        }
    }
    bottleGeo.dispose(); foilGeo.dispose(); corkGeo.dispose();

    // 6. Stepped Gothic Cornice, Pointed-Arch Cathedral Crown, Rose Medallion & Plaque
    const cornice = markNamedPart(makeMesh('rack_cornice_frieze',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.075 * S, L.corniceH, L.cabD + 0.065 * S, 0.014 * S, 2, smooth)), matWoodDark));
    cornice.position.set(0, yCorniceBase + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Front brass cellar plaque mounted cleanly proud of the cornice frieze
    const plaqueW = Math.min(0.28 * S, L.cabW * 0.36);
    const plaqueH = L.corniceH * 0.68;
    const plaqueFrame = markNamedPart(makeMesh('cellar_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.003 * S, 1, 2.5)), matBrass));
    mountOnBounds(plaqueFrame, cornice, '+z', 0.002 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('cellar_plaque_text', plaqueFrame, plaqueDecalMat, [plaqueW * 0.90, plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Pointed Gothic Ogive Arch Pediment
    const archHalfW = L.cabW * 0.44;
    const archPts = [
        [-archHalfW, 0],
        [-archHalfW * 0.86, L.archCrownH * 0.44],
        [-archHalfW * 0.52, L.archCrownH * 0.78],
        [0, L.archCrownH],
        [archHalfW * 0.52, L.archCrownH * 0.78],
        [archHalfW * 0.86, L.archCrownH * 0.44],
        [archHalfW, 0]
    ];
    const archGeo = makeBeveledExtrude(archPts, L.cabD * 0.52, 0.014 * S, { axis: 'z', bevelSegments: 2 });
    const archCrown = markNamedPart(makeMesh('gothic_arch_crown', archGeo, matWood));
    archCrown.position.set(0, yCrownBase - 0.008 * S, -L.cabD * 0.26);
    animGroup.add(archCrown);
    archGeo.dispose();

    // Circular Gothic Rose-Window Medallion Boss + Clipped Circular Decal
    const rMedallion = Math.min(L.archCrownH * 0.34, L.cabW * 0.11);
    const medGeo = makeLatheProfile([
        [0, 0], [rMedallion * 1.08, 0], [rMedallion * 1.04, 0.022 * S], [rMedallion * 0.94, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const roseBoss = markNamedPart(makeMesh('gothic_rose_medallion', medGeo, matBrass));
    roseBoss.rotation.x = Math.PI * 0.5;
    roseBoss.position.set(0, yCrownBase + L.archCrownH * 0.44, 0.004 * S);
    animGroup.add(roseBoss);
    medGeo.dispose();

    mountSurfaceDecal('gothic_rose_decal', roseBoss, roseDecalMat, [rMedallion * 1.72, rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Twin Turned Gothic Corner Spire Finials
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rFinial, 0], [L.rFinial * 1.12, 0.032 * S], [L.rFinial * 0.65, 0.056 * S],
        [L.rFinial * 0.85, 0.092 * S], [L.rFinial * 0.36, 0.155 * S], [0.005 * S, 0.215 * S], [0, 0.22 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const finial = markNamedPart(makeMesh(`gothic_spire_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matWoodDark));
        finial.position.set(sgn * (L.cabW * 0.46), yCrownBase - 0.006 * S, L.cabD * 0.26);
        const finialRing = makeMesh(`gothic_spire_ring_${sgn > 0 ? 'l' : 'r'}`,
            new THREE.TorusGeometry(L.rFinial * 0.92, 0.006 * S, 6, 12), matBrass);
        finialRing.rotation.x = Math.PI * 0.5;
        finialRing.position.set(sgn * (L.cabW * 0.46), yCrownBase + 0.052 * S, L.cabD * 0.26);
        animGroup.add(finial, finialRing);
    }
    finialGeo.dispose();

    // 7. Optional Asymmetric Gothic Wrought-Iron Candelabra & Crown Crest (Structure Knob + Night Accent)
    if (hasGothicCandelabra) {
        const cx = L.cabW * 0.28;
        const cy = yCorniceBase + L.corniceH;
        const cz = L.cabD * 0.22;

        const candBaseGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.038 * S, 0.018 * S],
            [0.018 * S, 0.042 * S], [0.012 * S, 0.145 * S], [0.026 * S, 0.16 * S], [0, 0.16 * S]
        ], 10);
        const candBase = markNamedPart(makeMesh('gothic_candelabra_stem', candBaseGeo, matIron));
        candBase.position.set(cx, cy - 0.004 * S, cz);
        animGroup.add(candBase);
        candBaseGeo.dispose();

        const flameGeo = makeLatheProfile([
            [0, 0], [0.010 * S, 0.008 * S], [0.012 * S, 0.022 * S], [0.004 * S, 0.044 * S], [0, 0.048 * S]
        ], 8);
        const candleOffsets = [
            { dx: 0, dy: 0.16 * S, h: 0.095 * S, tag: 'mid' },
            { dx: -0.068 * S, dy: 0.135 * S, h: 0.075 * S, tag: 'l' },
            { dx: 0.068 * S, dy: 0.135 * S, h: 0.075 * S, tag: 'r' }
        ];
        for (const c of candleOffsets) {
            if (c.dx !== 0) {
                makeStrutBetween(`candelabra_arm_${c.tag}`,
                    [cx, cy + 0.085 * S, cz],
                    [cx + c.dx, cy + c.dy, cz],
                    0.0065 * S, matIron, { parent: animGroup, embed: 0.006 * S });
            }
            const cup = makeMesh(`candelabra_cup_${c.tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.012 * S, 0.038 * S, 0.004 * S, 1, 2.5)), matBrass);
            cup.position.set(cx + c.dx, cy + c.dy, cz);
            const wax = makeMesh(`candelabra_wax_${c.tag}`,
                new THREE.CylinderGeometry(L.rCandle * 0.92, L.rCandle, c.h, 8), matWax);
            wax.position.set(cx + c.dx, cy + c.dy + c.h * 0.5 + 0.004 * S, cz);
            const flame = makeMesh(`candelabra_flame_${c.tag}`, flameGeo, matGlow, false);
            flame.position.set(cx + c.dx, cy + c.dy + c.h + 0.004 * S, cz);
            animGroup.add(cup, wax, flame);
        }
        flameGeo.dispose();

        // Gothic Iron Crest Cross-Finial on Arch Peak
        const peakY = yCrownBase + L.archCrownH - 0.012 * S;
        makeStrutBetween('crown_crest_vertical',
            [0, peakY, 0], [0, peakY + 0.11 * S, 0],
            0.008 * S, matIron, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('crown_crest_crossbar',
            [-0.042 * S, peakY + 0.068 * S, 0], [0.042 * S, peakY + 0.068 * S, 0],
            0.007 * S, matBrass, { parent: animGroup, embed: 0.005 * S });
    }

    // 8. Standard Hardware Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, yRackBase + 0.025 * S, L.cabD * 0.25], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, yLowerBase + 0.056 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', drawerOff, [0, -L.drawerH * 0.18, -drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [-L.cabW * 0.26, yCorniceBase + L.corniceH, L.cabD * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_gothic_wine_rack', type: 'box', parentNode: animGroup, layer: 'prop' });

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