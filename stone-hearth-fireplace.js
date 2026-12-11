// Asset: stone_hearth_fireplace | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy vinyl_chibi stone hearth fireplace with hollow firebox, glowing embers, timber mantel & hinged iron spark screens.
export const meta = {
    id: 'stone_hearth_fireplace',
    name: 'Stone Hearth Fireplace',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hearth_fireplace', 'openable_screen', 'surface_placement', 'light_source'],
    sceneTags: ['fireplace', 'hearth', 'stone', 'furniture', 'interior', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cottage_granite', options: ['cottage_granite', 'alpine_slate', 'sandstone_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        hasHearthTools: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cottage Stone Hearth', values: { colorway: 'cottage_granite', accentColor: '', widthSpan: 1.55, hasHearthTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slate Hearth', values: { colorway: 'alpine_slate', accentColor: '', widthSpan: 1.25, hasHearthTools: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Sandstone Hearth', values: { colorway: 'sandstone_hearth', accentColor: '', widthSpan: 1.85, hasHearthTools: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Evening Fireside', values: { colorway: 'cottage_granite', accentColor: '#FF9E2C', widthSpan: 1.55, hasHearthTools: true, openAmount: 0.5, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimal Alpine Mantel', values: { colorway: 'alpine_slate', accentColor: '#FF5E1A', widthSpan: 1.70, hasHearthTools: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_armchair_hearth', 'woven_wool_hearth_rug', 'rustic_oak_coffee_table', 'wrought_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cottage_granite', 'alpine_slate', 'sandstone_hearth'], 'cottage_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.85, 1.55);
    const hasHearthTools = options.hasHearthTools !== undefined ? Boolean(options.hasHearthTools) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasHearthTools, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cottage_granite: {
            stone: '#848B96', stoneDark: '#565D68', wood: '#8A5833', woodLight: '#C7A680',
            iron: '#2E343D', brass: '#D4A24C', ceramic: '#DCD2C3', ember: '#FF6E1A', flame: '#FFB32C'
        },
        alpine_slate: {
            stone: '#5D6674', stoneDark: '#3B424E', wood: '#6B4426', woodLight: '#B79976',
            iron: '#242930', brass: '#C4CDD6', ceramic: '#CED7E0', ember: '#FF5E1A', flame: '#FFA629'
        },
        sandstone_hearth: {
            stone: '#C6AA84', stoneDark: '#8F7554', wood: '#784A28', woodLight: '#D4B995',
            iron: '#35312E', brass: '#D9A74A', ceramic: '#EFE4D4', ember: '#FF7D24', flame: '#FFC247'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cottage_granite;
    const emberHex = resolveHex(accentColor, pal.ember);
    const flameHex = resolveHex(accentColor, pal.flame);

    const hearthBaseH = 0.10 * S;
    const hearthCapH = 0.055 * S;
    const hearthTopY = hearthBaseH + hearthCapH;
    const surroundW = (widthSpan - 0.16) * S;
    const surroundH = 1.06 * S;
    const surroundD = 0.60 * S;
    const surroundBackZ = -0.34 * S;
    const surroundFrontZ = surroundBackZ + surroundD;
    const backWallD = 0.14 * S;
    const pierD = surroundD - backWallD;
    const boxW = surroundW * 0.54;
    const boxH = 0.72 * S;
    const pierW = (surroundW - boxW) * 0.5;
    const mantelY = hearthTopY + surroundH;
    const mantelThick = 0.115 * S;
    const mantelTopY = mantelY + mantelThick - 0.008 * S;
    const chimneyH = 0.92 * S;
    const chimneyBaseW = surroundW * 0.76;
    const chimneyBaseD = surroundD * 0.78;
    const chimneyTopY = mantelTopY + chimneyH;

    const L = strictLayout({
        S,
        hearthW: widthSpan * S,
        hearthD: 0.80 * S,
        hearthBaseH,
        hearthCapH,
        hearthTopY,
        surroundW,
        surroundH,
        surroundD,
        surroundBackZ,
        surroundFrontZ,
        backWallD,
        pierD,
        boxW,
        boxH,
        pierW,
        mantelW: surroundW + 0.18 * S,
        mantelD: surroundD + 0.12 * S,
        mantelY,
        mantelThick,
        mantelTopY,
        chimneyH,
        chimneyBaseW,
        chimneyBaseD,
        chimneyTopY,
        totalH: chimneyTopY + 0.10 * S,
        doorW: boxW * 0.485,
        doorH: boxH - 0.03 * S,
        maxDoorDeg: 95,
        smooth: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_hearth_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.92, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matBirch = makeMat('mat_hearth_birch', 'wood_natural', {
        color: pal.woodLight, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCeramic = makeMat('mat_hearth_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.38, metalness: 0.04
    });
    const matGlass = makeMat('mat_hearth_glass', 'glass_clear', {
        color: '#CFE8F7', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_hearth_ember', 'emissive_core', {
        color: emberHex, roughness: 0.30, metalness: 0.02,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.55,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.55, nightEmissive: emberHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matFlame = makeMat('mat_hearth_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.0,
        emissive: flameHex, emissiveIntensity: nightMode ? 2.10 : 0.65,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.65, nightEmissive: flameHex, nightEmissiveIntensity: 2.10, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_hearth_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = '#9C6B3F';
        ctx.lineWidth = 3;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#E6B85C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.72, h * 0.52);
        ctx.lineTo(w * 0.60, h * 0.52);
        ctx.lineTo(w * 0.76, h * 0.72);
        ctx.lineTo(w * 0.24, h * 0.72);
        ctx.lineTo(w * 0.40, h * 0.52);
        ctx.lineTo(w * 0.28, h * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF2D6';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HEARTH', w * 0.5, h * 0.84, w - 56);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cottage_granite;
        const eHex = rHex(applied.accentColor, p.ember);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
        if (matByName.mat_hearth_stone_dark) matByName.mat_hearth_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
        if (matByName.mat_hearth_birch) matByName.mat_hearth_birch.color.set(p.woodLight);
        if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
        if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
        if (matByName.mat_hearth_ceramic) matByName.mat_hearth_ceramic.color.set(p.ceramic);
        if (matByName.mat_hearth_ember) {
            matByName.mat_hearth_ember.color.set(eHex);
            setDayEmissive(matByName.mat_hearth_ember, eHex, 0.55);
            setNightEmissive(matByName.mat_hearth_ember, eHex, 1.85);
        }
        if (matByName.mat_hearth_flame) {
            matByName.mat_hearth_flame.color.set(fHex);
            setDayEmissive(matByName.mat_hearth_flame, fHex, 0.65);
            setNightEmissive(matByName.mat_hearth_flame, fHex, 2.10);
        }
    });

    const baseGroup = makeGroup('hearth_lower_assembly');
    const chimneyGroup = makeGroup('hearth_chimney_assembly');
    animGroup.add(baseGroup, chimneyGroup);

    // 1. Primary Massing: Stepped Hearth Plinth & Hollow Firebox Surround
    const hearthBase = markNamedPart(makeMesh('hearth_plinth_base', makeRoundedBox(L.hearthW - 0.04 * S, L.hearthBaseH, L.hearthD - 0.04 * S, 0.018 * S, 2, L.smooth), matStoneDark));
    hearthBase.position.set(0, L.hearthBaseH * 0.5, 0.04 * S);
    const hearthCap = markNamedPart(makeMesh('hearth_plinth_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthCapH, L.hearthD, 0.016 * S, 2, L.smooth)), matStone));
    hearthCap.position.set(0, L.hearthBaseH + L.hearthCapH * 0.5, 0.04 * S);
    baseGroup.add(hearthBase, hearthCap);

    const fireboxFloor = makeMesh('hearth_firebox_floor', makeRoundedBox(L.boxW + 0.02 * S, 0.028 * S, L.pierD - 0.02 * S, 0.008 * S, 1, 2.5), matStoneDark);
    fireboxFloor.position.set(0, L.hearthTopY + 0.014 * S, L.surroundBackZ + L.backWallD + (L.pierD - 0.02 * S) * 0.5);
    baseGroup.add(fireboxFloor);

    const backWall = markNamedPart(makeMesh('hearth_back_wall', makeRoundedBox(L.surroundW - 0.024 * S, L.surroundH, L.backWallD, 0.018 * S, 2, L.smooth), matStone));
    backWall.position.set(0, L.hearthTopY + L.surroundH * 0.5 - 0.008 * S, L.surroundBackZ + L.backWallD * 0.5);
    baseGroup.add(backWall);

    const firebackPanel = markNamedPart(makeMesh('hearth_fireback_plate', makeRecessedPanel(L.boxW - 0.04 * S, L.boxH - 0.06 * S, 0.036 * S, 0.03 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matStoneDark));
    firebackPanel.position.set(0, L.hearthTopY + L.boxH * 0.5, L.surroundBackZ + L.backWallD + 0.018 * S);
    baseGroup.add(firebackPanel);

    const pierZ = L.surroundBackZ + L.backWallD + L.pierD * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.boxW * 0.5 + L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`hearth_pier_${tag}`, makeRoundedBox(L.pierW, L.surroundH, L.pierD, 0.020 * S, 2, L.smooth), matStone));
        pier.position.set(px, L.hearthTopY + L.surroundH * 0.5 - 0.008 * S, pierZ);
        baseGroup.add(pier);

        const trimSill = makeMesh(`hearth_pier_plinth_${tag}`, makeRoundedBox(L.pierW + 0.024 * S, 0.08 * S, L.pierD + 0.024 * S, 0.014 * S, 2, 2.3), matStoneDark);
        trimSill.position.set(px, L.hearthTopY + 0.036 * S, pierZ);
        baseGroup.add(trimSill);
    }

    const lintelH = L.surroundH - L.boxH;
    const lintel = markNamedPart(makeMesh('hearth_stone_lintel', makeRoundedBox(L.boxW + 0.012 * S, lintelH, L.pierD - 0.02 * S, 0.018 * S, 2, L.smooth), matStone));
    lintel.position.set(0, L.hearthTopY + L.boxH + lintelH * 0.5 - 0.008 * S, pierZ - 0.006 * S);
    baseGroup.add(lintel);

    const keystonePts = [[-0.085 * S, 0.14 * S], [0.085 * S, 0.14 * S], [0.062 * S, -0.14 * S], [-0.062 * S, -0.14 * S]];
    const keystone = markNamedPart(makeMesh('hearth_arch_keystone', bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.065 * S, 0.012 * S, { axis: 'z', bevelSegments: 2 })), matStoneDark));
    keystone.position.set(0, L.hearthTopY + L.boxH + lintelH * 0.44, L.surroundFrontZ - 0.005 * S);
    baseGroup.add(keystone);

    // 2. Secondary Relief Masonry Stones (Front, Sides & Back)
    const stoneRows = 4;
    for (let r = 0; r < stoneRows; r++) {
        const sy = L.hearthTopY + 0.15 * S + r * (L.surroundH - 0.24 * S) / (stoneRows - 1);
        for (const sgn of [-1, 1]) {
            const bw = L.pierW * (0.68 + (r % 2) * 0.14);
            const bh = 0.145 * S;
            const bx = sgn * (L.boxW * 0.5 + L.pierW * 0.5 + (r % 2 === 0 ? 0.012 : -0.012) * S);
            const frontStone = makeMesh(`hearth_stone_f_${r}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(bw, bh, 0.036 * S, 0.014 * S, 2, 2.2), r % 2 === 0 ? matStone : matStoneDark);
            frontStone.position.set(bx, sy, L.surroundFrontZ + 0.010 * S);
            frontStone.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05);
            baseGroup.add(frontStone);

            const sideStone = makeMesh(`hearth_stone_s_${r}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.034 * S, bh, L.pierD * 0.56, 0.014 * S, 2, 2.2), r % 2 === 1 ? matStone : matStoneDark);
            sideStone.position.set(sgn * (L.surroundW * 0.5 + 0.008 * S), sy, pierZ + (r % 2 === 0 ? 0.03 : -0.03) * S);
            sideStone.rotation.set((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.04);
            baseGroup.add(sideStone);
        }
    }

    // Rear Cleanout Service Hatch & Back Masonry Buttresses (Back-3/4 Polish)
    const cleanoutHatch = markNamedPart(makeMesh('hearth_rear_cleanout', makeRecessedPanel(0.32 * S, 0.28 * S, 0.045 * S, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' }), matIron));
    cleanoutHatch.position.set(0, L.hearthTopY + 0.24 * S, L.surroundBackZ - 0.014 * S);
    const cleanoutLatch = makeMesh('hearth_rear_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6)), matBrass);
    cleanoutLatch.position.set(0.08 * S, L.hearthTopY + 0.24 * S, L.surroundBackZ - 0.038 * S);
    baseGroup.add(cleanoutHatch, cleanoutLatch);

    for (const sgn of [-1, 1]) {
        const rearRib = makeMesh(`hearth_rear_buttress_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, L.surroundH - 0.06 * S, 0.045 * S, 0.014 * S, 2, 2.3), matStoneDark);
        rearRib.position.set(sgn * (L.surroundW * 0.34), L.hearthTopY + L.surroundH * 0.5 - 0.02 * S, L.surroundBackZ - 0.014 * S);
        baseGroup.add(rearRib);
    }

    // 3. Hand-Hewn Timber Mantel Beam, Corbels & Iron Corner Straps
    const mantelBeam = markNamedPart(makeMesh('hearth_mantel_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.mantelThick, L.mantelD, 0.024 * S, 2, 2.35)), matWood));
    mantelBeam.position.set(0, L.mantelY + L.mantelThick * 0.5 - 0.008 * S, -0.01 * S);
    baseGroup.add(mantelBeam);

    const corbelPts = [[0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.065 * S, 0.12 * S], [0, 0.16 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.095 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`hearth_mantel_corbel_${tag}`, corbelGeo, matWood));
        corbel.position.set(sgn * (L.boxW * 0.5 + L.pierW * 0.45), L.mantelY - 0.16 * S, L.surroundFrontZ - 0.01 * S);
        baseGroup.add(corbel);

        const strap = makeMesh(`hearth_mantel_strap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.mantelThick + 0.014 * S, L.mantelD + 0.014 * S, 0.008 * S, 1, 2.6)), matIron);
        strap.position.set(sgn * (L.mantelW * 0.5 - 0.11 * S), L.mantelY + L.mantelThick * 0.5 - 0.008 * S, -0.01 * S);
        baseGroup.add(strap);

        const rivet = makeMesh(`hearth_mantel_rivet_${tag}`, makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matBrass);
        rivet.position.set(sgn * (L.mantelW * 0.5 - 0.11 * S), L.mantelY + L.mantelThick * 0.5 - 0.008 * S, L.mantelD * 0.5 - 0.002 * S);
        baseGroup.add(rivet);
    }
    corbelGeo.dispose();

    // 4. Tapered Stone Chimney Breast & Flue Crown (Top-Down Polish)
    const chimneyBody = markNamedPart(makeMesh('hearth_chimney_breast', makeRoundedBox(L.chimneyBaseW, L.chimneyH, L.chimneyBaseD, 0.026 * S, { segments: 2, smoothness: L.smooth, taper: 0.72, taperAnchor: 'bottom' }), matStone));
    chimneyBody.position.set(0, L.mantelTopY + L.chimneyH * 0.5 - 0.012 * S, L.surroundBackZ + L.chimneyBaseD * 0.5 + 0.03 * S);
    chimneyGroup.add(chimneyBody);

    const chimTopW = L.chimneyBaseW * 0.72;
    const chimTopD = L.chimneyBaseD * 0.72;
    const chimCenterZ = L.surroundBackZ + L.chimneyBaseD * 0.5 + 0.03 * S;

    const chimneyCrown = markNamedPart(makeMesh('hearth_chimney_crown', bakeConvexEdgeHighlight(makeRoundedBox(chimTopW + 0.09 * S, 0.075 * S, chimTopD + 0.09 * S, 0.016 * S, 2, 2.3)), matStoneDark));
    chimneyCrown.position.set(0, L.chimneyTopY + 0.025 * S, chimCenterZ);
    const flueCollarGeo = makeLatheProfile([[0.12 * S, 0], [0.15 * S, 0], [0.15 * S, 0.07 * S], [0.12 * S, 0.07 * S], [0.12 * S, 0.015 * S], [0, 0.015 * S]], 14);
    const flueCollar = makeMesh('hearth_flue_collar', flueCollarGeo, matIron);
    flueCollar.position.set(0, L.chimneyTopY + 0.055 * S, chimCenterZ);
    chimneyGroup.add(chimneyCrown, flueCollar);
    flueCollarGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = (i + 0.5) / 3;
        const cy = L.mantelTopY + u * L.chimneyH * 0.88;
        const curHalfW = L.chimneyBaseW * (1 - 0.28 * u) * 0.5;
        const curHalfD = L.chimneyBaseD * (1 - 0.28 * u) * 0.5;
        for (const sgn of [-1, 1]) {
            const quoin = makeMesh(`hearth_chimney_quoin_${i}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.13 * S, 0.04 * S, 0.014 * S, 2, 2.2), i % 2 === 0 ? matStoneDark : matStone);
            quoin.position.set(sgn * (curHalfW - 0.05 * S), cy, chimCenterZ + curHalfD - 0.005 * S);
            quoin.rotation.set(0.12, 0, (rand() - 0.5) * 0.05);
            chimneyGroup.add(quoin);
        }
    }

    // 5. Firebox Interior: Iron Grate, Andirons, Glowing Embers, Charred Logs & Stylized Flames
    const fireCenterZ = L.surroundBackZ + L.backWallD + L.pierD * 0.48;
    const grateY = L.hearthTopY + 0.095 * S;
    const grateW = L.boxW * 0.66;
    const grateD = L.pierD * 0.56;

    const grateFrame = markNamedPart(makeMesh('hearth_fire_grate', makeRoundedBox(grateW, 0.024 * S, grateD, 0.008 * S, 1, 2.6), matIron));
    grateFrame.position.set(0, grateY, fireCenterZ);
    baseGroup.add(grateFrame);

    const rFinial = 0.028 * S;
    const andironPostGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.022 * S, 0.05 * S], [0.016 * S, 0.18 * S], [rFinial, 0.22 * S], [0.014 * S, 0.26 * S], [0, 0.27 * S]], 10);
    for (const sgn of [-1, 1]) {
        const ax = sgn * (grateW * 0.44);
        const andiron = markNamedPart(makeMesh(`hearth_andiron_${sgn > 0 ? 'l' : 'r'}`, andironPostGeo, matIron));
        andiron.position.set(ax, L.hearthTopY + 0.022 * S, fireCenterZ + grateD * 0.42);
        baseGroup.add(andiron);
        makeStrutBetween(`hearth_andiron_bar_${sgn > 0 ? 'l' : 'r'}`, [ax, grateY, fireCenterZ + grateD * 0.40], [ax, grateY, fireCenterZ - grateD * 0.42], 0.013 * S, matIron, { parent: baseGroup });
    }
    andironPostGeo.dispose();

    const emberBed = markNamedPart(makeMesh('hearth_ember_bed', makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 8, amp: 0.18, freq: 2.6, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.92, seed: 11 }), matEmber, false));
    emberBed.position.set(0, grateY + 0.028 * S, fireCenterZ);
    baseGroup.add(emberBed);

    const fireLogGeo = makeLatheProfile([[0, -0.20 * S], [0.044 * S, -0.19 * S], [0.048 * S, 0], [0.042 * S, 0.19 * S], [0, 0.20 * S]], 10);
    const logConfigs = [
        { pos: [-0.04 * S, grateY + 0.068 * S, fireCenterZ + 0.03 * S], rot: [0.12, 0.28, Math.PI * 0.46] },
        { pos: [0.05 * S, grateY + 0.072 * S, fireCenterZ - 0.03 * S], rot: [-0.10, -0.34, Math.PI * 0.54] },
        { pos: [0.0, grateY + 0.122 * S, fireCenterZ], rot: [0.06, 0.08, Math.PI * 0.50] }
    ];
    for (let i = 0; i < logConfigs.length; i++) {
        const lc = logConfigs[i];
        const flog = makeMesh(`hearth_fire_log_${i + 1}`, fireLogGeo, matWood);
        flog.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        flog.rotation.set(lc.rot[0], lc.rot[1], lc.rot[2]);
        baseGroup.add(flog);
    }
    fireLogGeo.dispose();

    const flameGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.04 * S], [0.064 * S, 0.11 * S], [0.034 * S, 0.20 * S], [0.010 * S, 0.28 * S], [0, 0.31 * S]], 10);
    const flameCfgs = [
        { pos: [0, grateY + 0.095 * S, fireCenterZ], sc: [1.05, 1.15, 0.95], rot: [0.04, 0.2, 0.05] },
        { pos: [-0.085 * S, grateY + 0.085 * S, fireCenterZ + 0.02 * S], sc: [0.76, 0.82, 0.76], rot: [-0.05, -0.4, 0.14] },
        { pos: [0.085 * S, grateY + 0.085 * S, fireCenterZ - 0.02 * S], sc: [0.72, 0.78, 0.72], rot: [0.06, 0.5, -0.15] }
    ];
    for (let i = 0; i < flameCfgs.length; i++) {
        const fc = flameCfgs[i];
        const fl = makeMesh(`hearth_flame_${i + 1}`, flameGeo, matFlame, false);
        fl.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
        fl.scale.set(fc.sc[0], fc.sc[1], fc.sc[2]);
        fl.rotation.set(fc.rot[0], fc.rot[1], fc.rot[2]);
        baseGroup.add(fl);
    }
    flameGeo.dispose();

    // 6. Articulated Wrought-Iron Spark-Screen Doors (hinge_mechanism, Zeroed Rest Pose)
    const openRad = openAmount * (L.maxDoorDeg * Math.PI / 180);
    const screenZ = L.surroundFrontZ + 0.018 * S;
    const screenCenterY = L.hearthTopY + L.doorH * 0.5 + 0.012 * S;
    const rBar = 0.008 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.boxW * 0.5 - 0.008 * S);
        const pivotName = `door_${tag}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, screenCenterY, screenZ], {
            role: 'screen_door_hinge',
            kind: 'rigid_pivot',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, L.maxDoorDeg] } : { y: [-L.maxDoorDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openRad, 0] });
        const dirToCenter = -sgn;
        const innerX = dirToCenter * L.doorW;
        const midX = dirToCenter * (L.doorW * 0.5);
        const halfH = L.doorH * 0.5;

        const frameTop = makeMesh(`screen_top_${tag}`, makeRoundedBox(L.doorW, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6), matIron);
        frameTop.position.set(midX, halfH - 0.013 * S, 0);
        const frameBot = makeMesh(`screen_bot_${tag}`, makeRoundedBox(L.doorW, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6), matIron);
        frameBot.position.set(midX, -halfH + 0.013 * S, 0);
        const frameOut = makeMesh(`screen_hinge_stile_${tag}`, makeRoundedBox(0.026 * S, L.doorH, 0.024 * S, 0.006 * S, 1, 2.6), matIron);
        frameOut.position.set(dirToCenter * 0.013 * S, 0, 0);
        const frameIn = makeMesh(`screen_center_stile_${tag}`, makeRoundedBox(0.024 * S, L.doorH, 0.022 * S, 0.006 * S, 1, 2.6), matIron);
        frameIn.position.set(innerX - dirToCenter * 0.012 * S, 0, 0);
        const midRail = makeMesh(`screen_mid_rail_${tag}`, makeRoundedBox(L.doorW - 0.024 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.6), matIron);
        midRail.position.set(midX, 0.06 * S, 0);
        doorOff.add(frameTop, frameBot, frameOut, frameIn, midRail);

        for (let b = 1; b <= 3; b++) {
            const bx = dirToCenter * (L.doorW * b / 4);
            makeStrutBetween(`screen_bar_${tag}_${b}`, [bx, -halfH + 0.015 * S, 0], [bx, halfH - 0.015 * S, 0], rBar, matIron, { parent: doorOff });
        }

        const knob = makeMesh(`screen_knob_${tag}`, makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matBrass);
        knob.position.set(innerX - dirToCenter * 0.036 * S, 0.06 * S, 0.022 * S);
        doorOff.add(knob);
    }

    // 7. Structure Knob (hasHearthTools): Fireside Tool Stand, Log Cradle & Asymmetric Mantel Decor
    if (hasHearthTools) {
        // Right side (-X): Wrought-Iron Hearth Tool Stand (clear of 95° door swing)
        const standX = -(L.hearthW * 0.5 - 0.11 * S);
        const standZ = L.surroundFrontZ + 0.06 * S;
        const standBaseGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.082 * S, 0.024 * S], [0.024 * S, 0.055 * S], [0, 0.06 * S]], 12);
        const standBase = markNamedPart(makeMesh('hearth_tool_stand_base', standBaseGeo, matIron));
        standBase.position.set(standX, L.hearthTopY - 0.004 * S, standZ);
        baseGroup.add(standBase);
        standBaseGeo.dispose();

        makeStrutBetween('hearth_tool_stand_pole', [standX, L.hearthTopY + 0.03 * S, standZ], [standX, L.hearthTopY + 0.62 * S, standZ], 0.012 * S, matIron, { parent: baseGroup });
        const standFinial = makeMesh('hearth_tool_stand_finial', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0 }), matBrass);
        standFinial.position.set(standX, L.hearthTopY + 0.635 * S, standZ);
        const toolHookBar = makeMesh('hearth_tool_hook_bar', makeRoundedBox(0.11 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.6), matBrass);
        toolHookBar.position.set(standX, L.hearthTopY + 0.56 * S, standZ);
        baseGroup.add(standFinial, toolHookBar);

        makeStrutBetween('hearth_poker_shaft', [standX - 0.036 * S, L.hearthTopY + 0.56 * S, standZ + 0.015 * S], [standX - 0.036 * S, L.hearthTopY + 0.06 * S, standZ + 0.015 * S], 0.008 * S, matIron, { parent: baseGroup });
        makeStrutBetween('hearth_shovel_shaft', [standX + 0.036 * S, L.hearthTopY + 0.56 * S, standZ - 0.015 * S], [standX + 0.036 * S, L.hearthTopY + 0.14 * S, standZ - 0.015 * S], 0.008 * S, matIron, { parent: baseGroup });
        const shovelBlade = makeMesh('hearth_shovel_blade', makeRoundedBox(0.065 * S, 0.095 * S, 0.012 * S, 0.005 * S, 1, 2.6), matIron);
        shovelBlade.position.set(standX + 0.036 * S, L.hearthTopY + 0.10 * S, standZ - 0.015 * S);
        baseGroup.add(shovelBlade);

        // Left side (+X): Wrought-Iron Log Cradle with Analytical Pyramid Birch Logs
        const cradleX = L.hearthW * 0.5 - 0.16 * S;
        const cradleZ = L.surroundFrontZ + 0.04 * S;
        const cradleBase = markNamedPart(makeMesh('hearth_log_cradle', makeRecessedPanel(0.24 * S, 0.15 * S, 0.24 * S, 0.018 * S, 0.125 * S, 0.006 * S, { upAxis: '+y' }), matIron));
        cradleBase.position.set(cradleX, L.hearthTopY + 0.072 * S, cradleZ);
        baseGroup.add(cradleBase);

        const rLog = 0.038 * S;
        const stackLogGeo = makeLatheProfile([[0, -0.13 * S], [rLog, -0.125 * S], [rLog * 1.04, 0], [rLog, 0.125 * S], [0, 0.13 * S]], 10);
        const yRow1 = L.hearthTopY + 0.032 * S + rLog;
        const yRow2 = yRow1 + rLog * Math.sqrt(3);
        const stackedLogs = [
            [cradleX - rLog * 1.05, yRow1, cradleZ],
            [cradleX + rLog * 1.05, yRow1, cradleZ],
            [cradleX, yRow2, cradleZ]
        ];
        for (let i = 0; i < stackedLogs.length; i++) {
            const p = stackedLogs[i];
            const logMesh = makeMesh(`hearth_birch_log_${i + 1}`, stackLogGeo, matBirch);
            logMesh.position.set(p[0], p[1], p[2]);
            logMesh.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.06, 0);
            baseGroup.add(logMesh);
        }
        stackLogGeo.dispose();

        // Mantelpiece Center: Framed Hearth Crest Plaque on Chimney Breast
        const plaqueFrame = markNamedPart(makeMesh('hearth_mantel_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.32 * S, 0.032 * S, 0.010 * S, 2, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, chimneyBody, '+z', 0.004 * S, [0, -0.12 * S, 0], chimneyGroup);
        mountSurfaceDecal('hearth_crest_decal_mesh', plaqueFrame, matCrestDecal, [0.32 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.0045 });

        // Mantelpiece Left (+X): Brass & Glass Hearth Lantern (Asymmetric Focal Accent)
        const lanX = L.mantelW * 0.34;
        const lanZ = 0.06 * S;
        const lanBase = markNamedPart(makeMesh('hearth_lantern_base', makeRoundedBox(0.14 * S, 0.030 * S, 0.14 * S, 0.010 * S, 2, 2.4), matBrass));
        lanBase.position.set(lanX, L.mantelTopY + 0.013 * S, lanZ);
        const lanGlass = makeMesh('hearth_lantern_glass', makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.012 * S, 2, 2.5), matGlass, false);
        lanGlass.position.set(lanX, L.mantelTopY + 0.105 * S, lanZ);
        const lanCap = makeMesh('hearth_lantern_cap', makeRoundedBox(0.15 * S, 0.036 * S, 0.15 * S, 0.012 * S, 2, 2.2), matBrass);
        lanCap.position.set(lanX, L.mantelTopY + 0.195 * S, lanZ);
        const lanCandle = makeMesh('hearth_lantern_flame', makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleY: 1.4 }), matFlame, false);
        lanCandle.position.set(lanX, L.mantelTopY + 0.095 * S, lanZ);
        baseGroup.add(lanBase, lanGlass, lanCap, lanCandle);

        // Mantelpiece Right (-X): Cozy Ceramic Pitcher & Mug
        const vaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.056 * S, 0.06 * S], [0.048 * S, 0.14 * S], [0.034 * S, 0.19 * S], [0.042 * S, 0.22 * S], [0, 0.22 * S]], 12);
        const vase = makeMesh('hearth_mantel_vase', vaseGeo, matCeramic);
        vase.position.set(-L.mantelW * 0.33, L.mantelTopY - 0.002 * S, 0.04 * S);
        vase.rotation.y = 0.35;
        baseGroup.add(vase);
        vaseGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.mantelTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.hearthTopY + 0.14 * S, fireCenterZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.totalH, chimCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_hearth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(chimneyGroup, { name: 'col_hearth_chimney', type: 'box', parentNode: animGroup, layer: 'architecture' });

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