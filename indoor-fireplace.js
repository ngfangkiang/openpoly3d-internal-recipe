// Asset: indoor_fireplace | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy Indoor Hearth Fireplace with hinged wrought-iron glass firescreen doors, sculpted firebox logs & flames, hearth tools, and optional chimney breast.

export const meta = {
    id: 'indoor_fireplace',
    name: 'Cozy Indoor Hearth Fireplace',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hearth_fireplace', 'openable_firescreen', 'mantel_placement', 'light_source'],
    sceneTags: ['fireplace', 'hearth', 'interior', 'furniture', 'stone', 'wood', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_stone_oak', options: ['warm_stone_oak', 'ivory_marble_brass', 'nordic_slate_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        hasChimneyBreast: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Stone & Oak Hearth', values: { colorway: 'warm_stone_oak', accentColor: '', widthSpan: 1.65, hasChimneyBreast: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic Mantel', values: { colorway: 'nordic_slate_pine', accentColor: '', widthSpan: 1.35, hasChimneyBreast: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Marble & Brass', values: { colorway: 'ivory_marble_brass', accentColor: '', widthSpan: 1.95, hasChimneyBreast: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Glowing Evening Fire', values: { colorway: 'warm_stone_oak', accentColor: '#FF7A18', widthSpan: 1.65, hasChimneyBreast: true, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low Marble Mantelpiece', values: { colorway: 'ivory_marble_brass', accentColor: '#FF9E2C', widthSpan: 1.75, hasChimneyBreast: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cozy_armchair', 'mantel_clock', 'firewood_rack', 'woven_hearth_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_stone_oak', 'ivory_marble_brass', 'nordic_slate_pine'], 'warm_stone_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.35, 1.95, 1.65);
    const hasChimneyBreast = options.hasChimneyBreast !== undefined ? Boolean(options.hasChimneyBreast) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasChimneyBreast, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const PALETTES = {
        warm_stone_oak: {
            stone: '#8B857C', stoneDark: '#6A655E', wood: '#8B5A32', woodDark: '#5D3A1F',
            iron: '#343A42', brass: '#D4A24C', brick: '#443C38', ceramic: '#C85A42',
            wax: '#FFF4DE', flame: '#FF9E2C', ember: '#FF5E1A'
        },
        ivory_marble_brass: {
            stone: '#E8E3D9', stoneDark: '#CBC3B5', wood: '#6E4726', woodDark: '#4B2E17',
            iron: '#2F343D', brass: '#DFB054', brick: '#3B3635', ceramic: '#2F6FD6',
            wax: '#FFF9EC', flame: '#FFA834', ember: '#FF661A'
        },
        nordic_slate_pine: {
            stone: '#5E6672', stoneDark: '#464D58', wood: '#C8A476', woodDark: '#8F6F47',
            iron: '#282D35', brass: '#C0CAD4', brick: '#35383E', ceramic: '#3B8C5A',
            wax: '#F7F3EA', flame: '#FF9424', ember: '#FF521B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_stone_oak;
    const flameHex = resolveHex(accentColor, pal.flame);
    const emberHex = resolveHex(accentColor, pal.ember);

    const mantelW = widthSpan * S;
    const bodyW = mantelW - 0.14 * S;
    const bodyH = 1.16 * S;
    const bodyD = 0.60 * S;
    const hearthH = 0.11 * S;
    const fireboxW = bodyW * 0.56;
    const fireboxH = 0.68 * S;
    const fireboxD = bodyD * 0.68;

    const L = strictLayout({
        S, mantelW, bodyW, bodyH, bodyD,
        hearthW: mantelW + 0.16 * S, hearthH, hearthD: bodyD + 0.34 * S, hearthZ: 0.155 * S,
        fireboxW, fireboxH, fireboxD,
        pierW: (bodyW - fireboxW) * 0.5,
        lintelH: bodyH - hearthH - fireboxH,
        mantelH: 0.092 * S, mantelD: bodyD + 0.14 * S,
        chimneyH: 1.02 * S, chimneyW: bodyW * 0.82, chimneyD: bodyD * 0.78,
        doorLeafW: fireboxW * 0.5 - 0.008 * S, doorH: fireboxH - 0.024 * S,
        maxOpenRad: THREE.MathUtils.degToRad(105),
        hasChimneyBreast
    });

    const matStone = makeMat('mat_fp_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matStoneDark = makeMat('mat_fp_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matBrick = makeMat('mat_fp_firebrick', 'stone_mineral', { color: pal.brick, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWood = makeMat('mat_fp_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matBark = makeMat('mat_fp_bark', 'wood_natural', { color: pal.woodDark, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matCutWood = makeMat('mat_fp_cut_wood', 'wood_natural', { color: '#D9B88C', roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_fp_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_fp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matCeramic = makeMat('mat_fp_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.38, metalness: 0.06 });
    const matWax = makeMat('mat_fp_wax', 'secondary_trim', { color: pal.wax, roughness: 0.46, metalness: 0.02 });
    const matFoliage = makeMat('mat_fp_foliage', 'cloth_accent', { color: '#4B8E4B', roughness: 0.74, metalness: 0.02 });
    const matGlass = makeMat('mat_fp_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_fp_ember', 'emissive_core', {
        color: '#3A231B', roughness: 0.68, metalness: 0.02,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matFlame = makeMat('mat_fp_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 2.15 : 0.75,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.75,
        nightEmissive: flameHex, nightEmissiveIntensity: 2.15, nightUseAccent: true
    });
    const matFlameCore = makeMat('mat_fp_flame_core', 'emissive_core', {
        color: '#FFF2B2', roughness: 0.12, metalness: 0.02,
        emissive: '#FFE484', emissiveIntensity: nightMode ? 2.40 : 0.85,
        dayEmissive: '#FFE484', dayEmissiveIntensity: 0.85,
        nightEmissive: '#FFE484', nightEmissiveIntensity: 2.40
    });

    const crestDecalMat = makeCanvasDecal('mat_fp_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B333E';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#4A6B82');
        grad.addColorStop(0.62, '#D9A066');
        grad.addColorStop(1, '#3B4E3F');
        ctx.fillStyle = grad;
        ctx.fillRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#2A3A34';
        ctx.beginPath();
        ctx.moveTo(24, h * 0.72);
        ctx.lineTo(w * 0.34, h * 0.42);
        ctx.lineTo(w * 0.58, h * 0.64);
        ctx.lineTo(w * 0.78, h * 0.46);
        ctx.lineTo(w - 24, h * 0.72);
        ctx.lineTo(w - 24, h - 24);
        ctx.lineTo(24, h - 24);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFE4A0';
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.28, w * 0.085, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
    }, { width: 512, height: 384, roughness: 0.44, metalness: 0.06, transparent: false });

    const clockDecalMat = makeCanvasDecal('mat_fp_clock_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FAF4E6';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.fillStyle = '#2D3138';
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * r * 0.78, cy + Math.sin(ang) * r * 0.78, i % 3 === 0 ? 9 : 5, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = '#242830';
        ctx.lineCap = 'round';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.34, cy - r * 0.28); ctx.stroke();
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.46, cy - r * 0.36); ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
    }, { size: 256, roughness: 0.28, metalness: 0.05, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_stone_oak;
        const fHex = rHex(applied.accentColor, p.flame);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_fp_stone) matByName.mat_fp_stone.color.set(p.stone);
        if (matByName.mat_fp_stone_dark) matByName.mat_fp_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fp_wood) matByName.mat_fp_wood.color.set(p.wood);
        if (matByName.mat_fp_bark) matByName.mat_fp_bark.color.set(p.woodDark);
        if (matByName.mat_fp_iron) matByName.mat_fp_iron.color.set(p.iron);
        if (matByName.mat_fp_brass) matByName.mat_fp_brass.color.set(p.brass);
        if (matByName.mat_fp_firebrick) matByName.mat_fp_firebrick.color.set(p.brick);
        if (matByName.mat_fp_ceramic) matByName.mat_fp_ceramic.color.set(p.ceramic);
        if (matByName.mat_fp_wax) matByName.mat_fp_wax.color.set(p.wax);
        if (matByName.mat_fp_ember) {
            setDayEmissive(matByName.mat_fp_ember, eHex, 0.42);
            setNightEmissive(matByName.mat_fp_ember, eHex, 1.75);
        }
        if (matByName.mat_fp_flame) {
            matByName.mat_fp_flame.color.set(fHex);
            setDayEmissive(matByName.mat_fp_flame, fHex, 0.75);
            setNightEmissive(matByName.mat_fp_flame, fHex, 2.15);
        }
        if (matByName.mat_fp_flame_core) {
            setDayEmissive(matByName.mat_fp_flame_core, '#FFE484', 0.85);
            setNightEmissive(matByName.mat_fp_flame_core, '#FFE484', 2.40);
        }
    });

    const baseGroup = [];

    // 1. Stepped Stone Hearth Slab
    const hearthSlab = markNamedPart(makeMesh('hearth_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.hearthW, L.hearthH, L.hearthD, 0.022 * S, 2, smoothVal)), matStoneDark));
    hearthSlab.position.set(0, L.hearthH * 0.5, L.hearthZ);
    animGroup.add(hearthSlab);
    baseGroup.push(hearthSlab);

    const hearthInset = makeMesh('hearth_firebox_tile', makeRoundedBox(L.fireboxW + 0.04 * S, 0.016 * S, L.fireboxD + 0.10 * S, 0.006 * S, 1, 2.5), matBrick);
    hearthInset.position.set(0, L.hearthH + 0.006 * S, 0.05 * S);
    animGroup.add(hearthInset);

    // 2. Surround Left & Right Piers + Upper Lintel + Recessed Firebox Cavity
    const pierY = L.hearthH + L.fireboxH * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.fireboxW * 0.5 + L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`surround_pier_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.fireboxH + 0.016 * S, L.bodyD, 0.020 * S, 2, smoothVal)), matStone));
        pier.position.set(px, pierY, 0);
        animGroup.add(pier);
        baseGroup.push(pier);

        const pilaster = makeMesh(`surround_pilaster_${tag}`, makeRecessedPanel(L.pierW * 0.66, L.fireboxH * 0.78, 0.032 * S, 0.024 * S, 0.014 * S, 0.006 * S), matStoneDark);
        pilaster.position.set(px, pierY, L.bodyD * 0.5 + 0.008 * S);
        animGroup.add(pilaster);

        const plinthBlock = makeMesh(`surround_plinth_${tag}`, makeRoundedBox(L.pierW + 0.024 * S, 0.068 * S, L.bodyD + 0.024 * S, 0.012 * S, 2, smoothVal), matStoneDark);
        plinthBlock.position.set(px, L.hearthH + 0.030 * S, 0);
        animGroup.add(plinthBlock);
    }

    const lintelY = L.hearthH + L.fireboxH + L.lintelH * 0.5;
    const lintel = markNamedPart(makeMesh('surround_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, L.lintelH, L.bodyD + 0.028 * S, 0.020 * S, 2, smoothVal)), matStone));
    lintel.position.set(0, lintelY, 0);
    animGroup.add(lintel);
    baseGroup.push(lintel);

    const friezePanel = makeMesh('surround_frieze_panel', makeRecessedPanel(L.fireboxW + 0.10 * S, L.lintelH * 0.62, 0.030 * S, 0.024 * S, 0.014 * S, 0.006 * S), matStoneDark);
    friezePanel.position.set(0, lintelY, L.bodyD * 0.5 + 0.018 * S);
    const keystone = makeMesh('surround_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.lintelH * 0.78, 0.044 * S, 0.010 * S, 2, smoothVal, 1.14)), matStone);
    keystone.position.set(0, lintelY, L.bodyD * 0.5 + 0.026 * S);
    animGroup.add(friezePanel, keystone);

    // Inner Firebox Back Wall & Cast-Iron Fireback (zero coplanar overlap)
    const backWallThick = L.bodyD - L.fireboxD;
    const backWall = markNamedPart(makeMesh('firebox_back_wall', makeRoundedBox(L.fireboxW + 0.06 * S, L.fireboxH + 0.03 * S, backWallThick, 0.012 * S, 1, 2.5), matBrick));
    backWall.position.set(0, pierY, -L.bodyD * 0.5 + backWallThick * 0.5 + 0.010 * S);
    const fireback = makeMesh('firebox_cast_back', makeRecessedPanel(L.fireboxW * 0.78, L.fireboxH * 0.78, 0.026 * S, 0.032 * S, 0.012 * S, 0.005 * S), matIron);
    fireback.position.set(0, pierY - 0.02 * S, -L.bodyD * 0.5 + backWallThick + 0.016 * S);
    animGroup.add(backWall, fireback);

    // Rear (-Z) Masonry Inspection Hatch & Flue Damper Louvers (Back 3/4 polish)
    const rearPanel = markNamedPart(makeMesh('rear_service_panel', makeRecessedPanel(L.bodyW * 0.72, L.fireboxH * 0.84, 0.032 * S, 0.036 * S, 0.016 * S, 0.006 * S), matStoneDark));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, pierY, -L.bodyD * 0.5 - 0.008 * S);
    const cleanoutHatch = makeMesh('rear_cleanout_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matIron);
    cleanoutHatch.position.set(0, L.hearthH + 0.22 * S, -L.bodyD * 0.5 - 0.014 * S);
    const cleanoutKnob = makeMesh('rear_cleanout_knob', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.018 * S, 0.020 * S], [0.010 * S, 0.030 * S], [0, 0.032 * S]], 10), matBrass);
    cleanoutKnob.rotation.x = -Math.PI * 0.5;
    cleanoutKnob.position.set(0.08 * S, L.hearthH + 0.22 * S, -L.bodyD * 0.5 - 0.026 * S);
    animGroup.add(rearPanel, cleanoutHatch, cleanoutKnob);

    // 3. Chunky Wooden Mantel Shelf & Sculpted Corbels
    const mantelShelfY = L.bodyH + L.mantelH * 0.5 - 0.008 * S;
    const mantelShelf = markNamedPart(makeMesh('mantel_shelf', bakeConvexEdgeHighlight(makeRoundedBox(L.mantelW, L.mantelH, L.mantelD, 0.022 * S, 2, smoothVal)), matWood));
    mantelShelf.position.set(0, mantelShelfY, 0.045 * S);
    const mantelMolding = makeMesh('mantel_molding', makeRoundedBox(L.mantelW - 0.07 * S, 0.034 * S, L.mantelD - 0.06 * S, 0.010 * S, 2, smoothVal), matWood);
    mantelMolding.position.set(0, L.bodyH - 0.012 * S, 0.035 * S);
    animGroup.add(mantelShelf, mantelMolding);
    baseGroup.push(mantelShelf);

    const corbelPts = [[0, 0], [0.11 * S, 0], [0.11 * S, -0.045 * S], [0.075 * S, -0.11 * S], [0.03 * S, -0.16 * S], [0, -0.18 * S]];
    const corbelGeo = makeBeveledExtrude(corbelPts, 0.085 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S });
    for (const sgn of [-1, 1]) {
        const corbel = makeMesh(`mantel_corbel_${sgn > 0 ? 'l' : 'r'}`, corbelGeo, matWood);
        corbel.position.set(sgn * (L.bodyW * 0.5 - 0.12 * S), L.bodyH - 0.016 * S, L.bodyD * 0.5 + 0.008 * S);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // 4. Firebox Interior: Cast-Iron Grate, Andirons, Glowing Embers, Split Logs & Stylized Flames
    const grateY = L.hearthH + 0.055 * S;
    const grateW = L.fireboxW * 0.66;
    const grateD = L.fireboxD * 0.58;
    for (const sgn of [-1, 1]) {
        const ax = sgn * (grateW * 0.48);
        const andironFoot = makeMesh(`andiron_foot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.042 * S, 0.032 * S, grateD + 0.08 * S, 0.008 * S, 1, 2.5), matIron);
        andironFoot.position.set(ax, L.hearthH + 0.022 * S, 0.02 * S);
        const andironPost = makeMesh(`andiron_finial_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.024 * S, 0], [0.016 * S, 0.07 * S], [0.028 * S, 0.14 * S], [0.014 * S, 0.18 * S], [0.030 * S, 0.22 * S], [0, 0.25 * S]], 10), matBrass);
        andironPost.position.set(ax, L.hearthH + 0.025 * S, grateD * 0.5 + 0.04 * S);
        animGroup.add(andironFoot, andironPost);
    }
    for (let i = 0; i < 4; i++) {
        const gz = -grateD * 0.42 + (i / 3) * grateD * 0.84;
        makeStrutBetween(`grate_bar_${i}`, [-grateW * 0.5, grateY, gz], [grateW * 0.5, grateY, gz], 0.011 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    }

    const emberBed = markNamedPart(makeMesh('firebox_ember_bed', makeSmoothBlob(0.16 * S, { wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.6, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.05, seed: 17 }), matEmber));
    emberBed.position.set(0, grateY + 0.035 * S, 0.01 * S);
    animGroup.add(emberBed);

    const rLog = 0.048 * S;
    const logLen = grateW * 0.86;
    const logConfigs = [
        { pos: [0, grateY + 0.068 * S, -0.03 * S], rot: [0.06, 0.14, Math.PI * 0.5] },
        { pos: [0.02 * S, grateY + 0.068 * S, 0.06 * S], rot: [-0.08, -0.18, Math.PI * 0.5] },
        { pos: [-0.04 * S, grateY + 0.132 * S, 0.01 * S], rot: [0.18, 0.46, Math.PI * 0.5 - 0.14] },
        { pos: [0.05 * S, grateY + 0.136 * S, 0.02 * S], rot: [-0.14, -0.52, Math.PI * 0.5 + 0.16] }
    ];
    const logGeo = makeLatheProfile([[0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog * 0.94, 0], [rLog * 1.04, logLen * 0.5], [0, logLen * 0.5]], 10);
    const logCapGeo = makeLatheProfile([[0, 0], [rLog * 0.88, 0], [rLog * 0.84, 0.008 * S], [0, 0.008 * S]], 10);
    logConfigs.forEach((cfg, idx) => {
        const logMesh = makeMesh(`firewood_log_${idx}`, logGeo, matBark);
        logMesh.position.set(...cfg.pos);
        logMesh.rotation.set(...cfg.rot);
        animGroup.add(logMesh);
    });

    // Sculpted Stylized Flames
    const flameOuterGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.02 * S], [0.095 * S, 0.09 * S], [0.072 * S, 0.19 * S],
        [0.036 * S, 0.28 * S], [0.012 * S, 0.34 * S], [0, 0.36 * S]
    ], 12);
    const flameMain = markNamedPart(makeMesh('fire_flame_main', flameOuterGeo, matFlame, false));
    flameMain.position.set(0, grateY + 0.12 * S, 0.01 * S);
    flameMain.rotation.set(0.05, 0.2, -0.06);
    const flameL = makeMesh('fire_flame_l', flameOuterGeo, matFlame, false);
    flameL.scale.set(0.72, 0.78, 0.72);
    flameL.position.set(0.11 * S, grateY + 0.11 * S, 0.02 * S);
    flameL.rotation.set(-0.04, 0.4, 0.18);
    const flameR = makeMesh('fire_flame_r', flameOuterGeo, matFlame, false);
    flameR.scale.set(0.68, 0.72, 0.68);
    flameR.position.set(-0.11 * S, grateY + 0.11 * S, -0.01 * S);
    flameR.rotation.set(0.06, -0.3, -0.20);
    const flameCore = makeMesh('fire_flame_core', flameOuterGeo, matFlameCore, false);
    flameCore.scale.set(0.52, 0.58, 0.52);
    flameCore.position.set(0, grateY + 0.13 * S, 0.025 * S);
    animGroup.add(flameMain, flameL, flameR, flameCore);
    flameOuterGeo.dispose();

    // 5. Articulated Twin Hinged Firescreen Doors (door_l_pivot at +X, door_r_pivot at -X)
    const doorHingeZ = L.bodyD * 0.5 - 0.014 * S;
    const doorBaseY = L.hearthH + 0.014 * S;
    const frameThick = 0.024 * S;
    const frameDepth = 0.022 * S;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const hingeX = sgn * (L.fireboxW * 0.5 - 0.004 * S);
        const limits = sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] };
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, doorBaseY, doorHingeZ], {
            role: 'firescreen_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const openAngle = sgn * openAmount * L.maxOpenRad;
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openAngle, 0] });

        const leafCenterX = -sgn * (L.doorLeafW * 0.5);
        const leafCenterY = L.doorH * 0.5;
        // Outer & Inner vertical stiles
        const stileOuter = makeMesh(`door_${tag}_stile_outer`, makeRoundedBox(frameThick, L.doorH, frameDepth, 0.005 * S, 1, 2.5), matIron);
        stileOuter.position.set(-sgn * (frameThick * 0.5), leafCenterY, 0);
        const stileInner = makeMesh(`door_${tag}_stile_inner`, makeRoundedBox(frameThick, L.doorH, frameDepth, 0.005 * S, 1, 2.5), matIron);
        stileInner.position.set(-sgn * (L.doorLeafW - frameThick * 0.5), leafCenterY, 0);
        // Top & Bottom rails (stepped 0.004*S thinner in Z to eliminate coplanar Z-fighting)
        const railSpan = L.doorLeafW - frameThick * 1.6;
        const railTop = makeMesh(`door_${tag}_rail_top`, makeRoundedBox(railSpan, frameThick, frameDepth - 0.004 * S, 0.004 * S, 1, 2.5), matIron);
        railTop.position.set(leafCenterX, L.doorH - frameThick * 0.5, 0);
        const railBot = makeMesh(`door_${tag}_rail_bot`, makeRoundedBox(railSpan, frameThick, frameDepth - 0.004 * S, 0.004 * S, 1, 2.5), matIron);
        railBot.position.set(leafCenterX, frameThick * 0.5, 0);
        // Tempered Glass Pane + Vertical Wrought-Iron Mullion
        const glassPane = makeMesh(`door_${tag}_glass`, makeRoundedBox(L.doorLeafW - frameThick * 1.8, L.doorH - frameThick * 1.8, 0.006 * S, 0.002 * S, 1, 2.5), matGlass, false);
        glassPane.position.set(leafCenterX, leafCenterY, 0);
        const mullion = makeMesh(`door_${tag}_mullion`, makeRoundedBox(0.012 * S, L.doorH - frameThick * 1.7, 0.012 * S, 0.003 * S, 1, 2.5), matIron);
        mullion.position.set(leafCenterX, leafCenterY, 0.005 * S);
        // Brass Pull Handle + Hinge Knuckles
        const handle = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matBrass);
        handle.position.set(-sgn * (L.doorLeafW - 0.022 * S), leafCenterY, 0.020 * S);
        const knuckleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.052 * S], [0, 0.052 * S]], 8);
        const knTop = makeMesh(`door_${tag}_hinge_top`, knuckleGeo, matBrass);
        knTop.position.set(0, L.doorH * 0.78, 0.006 * S);
        const knBot = makeMesh(`door_${tag}_hinge_bot`, knuckleGeo, matBrass);
        knBot.position.set(0, L.doorH * 0.16, 0.006 * S);
        knuckleGeo.dispose();

        doorOff.add(stileOuter, stileInner, railTop, railBot, glassPane, mullion, handle, knTop, knBot);
    }

    // 6. Optional Upper Chimney Breast + Framed Landscape Crest OR Classic Brass Mantel Clock
    const mantelTopY = L.bodyH + L.mantelH - 0.008 * S;
    if (L.hasChimneyBreast) {
        const chimneyMesh = markNamedPart(makeMesh('chimney_breast', bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW, L.chimneyH, L.chimneyD, 0.024 * S, 2, smoothVal, 0.84)), matStone));
        chimneyMesh.position.set(0, mantelTopY + L.chimneyH * 0.5 - 0.012 * S, -L.bodyD * 0.09);
        const chimneyCrown = makeMesh('chimney_crown_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.chimneyW * 0.88, 0.068 * S, L.chimneyD * 0.88, 0.014 * S, 2, smoothVal)), matStoneDark);
        chimneyCrown.position.set(0, mantelTopY + L.chimneyH + 0.016 * S, -L.bodyD * 0.09);
        const flueRecess = makeMesh('chimney_top_flue', makeRecessedPanel(L.chimneyW * 0.52, 0.045 * S, L.chimneyD * 0.52, 0.032 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' }), matBrick);
        flueRecess.position.set(0, mantelTopY + L.chimneyH + 0.042 * S, -L.bodyD * 0.09);
        animGroup.add(chimneyMesh, chimneyCrown, flueRecess);

        // Framed Mantel Artwork mounted proud of chimney front
        const frameW = L.chimneyW * 0.58;
        const frameH = L.chimneyH * 0.52;
        const artFrame = markNamedPart(makeMesh('mantel_art_frame', makeRecessedPanel(frameW, frameH, 0.036 * S, 0.038 * S, 0.014 * S, 0.008 * S), matWood));
        mountOnBounds(artFrame, chimneyMesh, '+z', 0.004 * S, [0, 0.02 * S, 0], animGroup);
        mountSurfaceDecal('mantel_art_canvas', artFrame, crestDecalMat, [frameW - 0.088 * S, frameH - 0.088 * S], {
            face: '+z', surfaceOffset: 0.0045, insideRecess: true, recessDepth: 0.012 * S
        });

        // Subtle stone accent quoin blocks on chimney corners
        for (const sgn of [-1, 1]) {
            const quoin = makeMesh(`chimney_quoin_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.085 * S, 0.14 * S, 0.095 * S, 0.012 * S, 1, 2.5), matStoneDark);
            quoin.position.set(sgn * (L.chimneyW * 0.45), mantelTopY + L.chimneyH * 0.26, -L.bodyD * 0.09 + L.chimneyD * 0.40);
            animGroup.add(quoin);
        }
        addAutoCollider([chimneyMesh, chimneyCrown], { name: 'col_chimney_breast', type: 'box', parentNode: animGroup, layer: 'architecture' });
    } else {
        // Low Mantel Silhouette: Classic Arched Brass Mantel Clock at Center
        const clockW = 0.24 * S, clockH = 0.26 * S;
        const clockPts = [
            [-clockW * 0.5, 0], [clockW * 0.5, 0], [clockW * 0.46, clockH * 0.62],
            [clockW * 0.30, clockH * 0.90], [0, clockH], [-clockW * 0.30, clockH * 0.90], [-clockW * 0.46, clockH * 0.62]
        ];
        const clockBody = markNamedPart(makeMesh('mantel_clock_body', makeBeveledExtrude(clockPts, 0.095 * S, 0.012 * S, { cornerRadius: 0.014 * S }), matWood));
        clockBody.position.set(0, mantelTopY - 0.004 * S, 0.02 * S);
        const clockBezel = makeMesh('mantel_clock_bezel', makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.018 * S], [0, 0.018 * S]], 16), matBrass);
        clockBezel.rotation.x = Math.PI * 0.5;
        clockBezel.position.set(0, mantelTopY + clockH * 0.48, 0.068 * S);
        animGroup.add(clockBody, clockBezel);
        mountSurfaceDecal('mantel_clock_face', clockBezel, clockDecalMat, [0.142 * S, 0.142 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.003
        });
    }

    // 7. Cozy Mantel Decor: Left Brass Candle Trio + Right Ceramic Vase & Tilted Books
    const candleX = L.mantelW * 0.34;
    const candleZ = L.hasChimneyBreast ? L.bodyD * 0.5 - 0.02 * S : 0.06 * S;
    const candleDefs = [
        { dx: -0.05 * S, dz: 0.01 * S, h: 0.15 * S, r: 0.026 * S },
        { dx: 0.03 * S, dz: -0.02 * S, h: 0.11 * S, r: 0.024 * S }
    ];
    candleDefs.forEach((cd, i) => {
        const holder = makeMesh(`mantel_candle_holder_${i}`, makeLatheProfile([[0, 0], [cd.r * 1.45, 0], [cd.r * 1.2, 0.022 * S], [cd.r * 0.6, 0.045 * S], [cd.r * 1.25, 0.062 * S], [0, 0.062 * S]], 10), matBrass);
        holder.position.set(candleX + cd.dx, mantelTopY - 0.002 * S, candleZ + cd.dz);
        const wax = makeMesh(`mantel_candle_wax_${i}`, makeLatheProfile([[0, 0], [cd.r, 0], [cd.r * 0.96, cd.h], [0, cd.h]], 10), matWax);
        wax.position.set(candleX + cd.dx, mantelTopY + 0.055 * S, candleZ + cd.dz);
        const wickFlame = makeMesh(`mantel_candle_flame_${i}`, makeLatheProfile([[0, 0], [0.011 * S, 0.012 * S], [0.006 * S, 0.034 * S], [0, 0.042 * S]], 8), matFlameCore, false);
        wickFlame.position.set(candleX + cd.dx, mantelTopY + 0.054 * S + cd.h, candleZ + cd.dz);
        animGroup.add(holder, wax, wickFlame);
    });

    const vaseX = -L.mantelW * 0.34;
    const vaseZ = candleZ;
    const vase = markNamedPart(makeMesh('mantel_ceramic_vase', makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.072 * S, 0.06 * S], [0.068 * S, 0.13 * S],
        [0.038 * S, 0.18 * S], [0.046 * S, 0.21 * S], [0, 0.21 * S]
    ], 14), matCeramic));
    vase.position.set(vaseX, mantelTopY - 0.003 * S, vaseZ);
    const leafCluster = makeMesh('mantel_vase_foliage', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.1, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 31 }), matFoliage);
    leafCluster.position.set(vaseX, mantelTopY + 0.22 * S, vaseZ);
    animGroup.add(vase, leafCluster);

    const bookBase = makeMesh('mantel_book_bottom', makeRoundedBox(0.16 * S, 0.032 * S, 0.115 * S, 0.006 * S, 1, 2.5), matStoneDark);
    bookBase.position.set(vaseX + 0.14 * S, mantelTopY + 0.014 * S, vaseZ + 0.01 * S);
    bookBase.rotation.y = 0.06 + (rand() - 0.5) * 0.06;
    const bookTop = makeMesh('mantel_book_top', makeRoundedBox(0.14 * S, 0.026 * S, 0.105 * S, 0.005 * S, 1, 2.5), matCeramic);
    bookTop.position.set(vaseX + 0.14 * S, mantelTopY + 0.042 * S, vaseZ + 0.01 * S);
    bookTop.rotation.y = -0.10 + (rand() - 0.5) * 0.06;
    animGroup.add(bookBase, bookTop);

    // 8. Hearth Side Accessories (Positioned cleanly outside 105° firescreen door sweep)
    // Right (-X): Wrought-Iron Hearth Tool Stand (Poker + Shovel)
    const toolX = -L.hearthW * 0.5 + 0.12 * S;
    const toolZ = L.bodyD * 0.5 + 0.17 * S;
    const toolStandBase = markNamedPart(makeMesh('hearth_tool_base', makeLatheProfile([[0, 0], [0.088 * S, 0], [0.082 * S, 0.022 * S], [0.032 * S, 0.046 * S], [0, 0.048 * S]], 12), matIron));
    toolStandBase.position.set(toolX, L.hearthH - 0.004 * S, toolZ);
    animGroup.add(toolStandBase);
    makeStrutBetween('hearth_tool_stem', [toolX, L.hearthH + 0.03 * S, toolZ], [toolX, L.hearthH + 0.62 * S, toolZ], 0.010 * S, matIron, { parent: animGroup });
    const toolFinial = makeMesh('hearth_tool_finial', makeLatheProfile([[0, 0], [0.022 * S, 0.015 * S], [0.012 * S, 0.045 * S], [0.024 * S, 0.065 * S], [0, 0.085 * S]], 10), matBrass);
    toolFinial.position.set(toolX, L.hearthH + 0.60 * S, toolZ);
    const toolCrossbar = makeMesh('hearth_tool_bar', makeRoundedBox(0.14 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
    toolCrossbar.position.set(toolX, L.hearthH + 0.56 * S, toolZ);
    animGroup.add(toolFinial, toolCrossbar);
    makeStrutBetween('hearth_poker_rod', [toolX - 0.048 * S, L.hearthH + 0.56 * S, toolZ + 0.01 * S], [toolX - 0.048 * S, L.hearthH + 0.08 * S, toolZ + 0.01 * S], 0.007 * S, matIron, { parent: animGroup });
    makeStrutBetween('hearth_shovel_rod', [toolX + 0.048 * S, L.hearthH + 0.56 * S, toolZ + 0.01 * S], [toolX + 0.048 * S, L.hearthH + 0.14 * S, toolZ + 0.01 * S], 0.007 * S, matIron, { parent: animGroup });
    const shovelBlade = makeMesh('hearth_shovel_blade', makeRoundedBox(0.064 * S, 0.092 * S, 0.014 * S, 0.005 * S, 1, 2.5), matIron);
    shovelBlade.position.set(toolX + 0.048 * S, L.hearthH + 0.105 * S, toolZ + 0.012 * S);
    animGroup.add(shovelBlade);

    // Left (+X): Wrought-Iron Firewood Cradle + Spare Logs
    const cradleX = L.hearthW * 0.5 - 0.16 * S;
    const cradleZ = L.bodyD * 0.5 + 0.16 * S;
    const cradlePts = [[-0.12 * S, 0.15 * S], [-0.09 * S, 0.04 * S], [0, 0.015 * S], [0.09 * S, 0.04 * S], [0.12 * S, 0.15 * S]];
    const cradleGeo = makeTaperedTube(cradlePts.map(([x, y]) => [x, y, 0]), 0.011 * S, 14, 8, { profile: 'strap' });
    for (const dz of [-0.09 * S, 0.09 * S]) {
        const rib = makeMesh(`log_cradle_rib_${dz > 0 ? 'f' : 'b'}`, cradleGeo, matIron);
        rib.position.set(cradleX, L.hearthH + 0.004 * S, cradleZ + dz);
        animGroup.add(rib);
    }
    cradleGeo.dispose();
    makeStrutBetween('log_cradle_rail_l', [cradleX - 0.09 * S, L.hearthH + 0.045 * S, cradleZ - 0.09 * S], [cradleX - 0.09 * S, L.hearthH + 0.045 * S, cradleZ + 0.09 * S], 0.009 * S, matIron, { parent: animGroup });
    makeStrutBetween('log_cradle_rail_r', [cradleX + 0.09 * S, L.hearthH + 0.045 * S, cradleZ - 0.09 * S], [cradleX + 0.09 * S, L.hearthH + 0.045 * S, cradleZ + 0.09 * S], 0.009 * S, matIron, { parent: animGroup });

    const spareOffsets = [
        [-0.044 * S, 0.072 * S], [0.044 * S, 0.072 * S], [0, 0.145 * S]
    ];
    spareOffsets.forEach(([ox, oy], idx) => {
        const sLog = makeMesh(`spare_log_${idx}`, logGeo, matBark);
        sLog.scale.set(0.84, 0.62, 0.84);
        sLog.rotation.x = Math.PI * 0.5;
        sLog.position.set(cradleX + ox, L.hearthH + oy, cradleZ);
        const sCap = makeMesh(`spare_log_cap_${idx}`, logCapGeo, matCutWood);
        sCap.scale.set(0.84, 1.0, 0.84);
        sCap.rotation.x = Math.PI * 0.5;
        sCap.position.set(cradleX + ox, L.hearthH + oy, cradleZ + logLen * 0.31);
        animGroup.add(sLog, sCap);
    });
    logGeo.dispose();
    logCapGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, mantelTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.hearthH + 0.06 * S, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('slot_1', animGroup, [L.mantelW * 0.32, mantelTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [-L.mantelW * 0.32, mantelTopY, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_hearth_surround', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}