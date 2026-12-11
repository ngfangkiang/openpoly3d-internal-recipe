// Asset: vanity_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'vanity_mirror',
    name: 'Studio Vanity Mirror',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dressing_vanity', 'tilting_mirror', 'openable_drawer', 'surface_placement'],
    sceneTags: ['vanity', 'mirror', 'furniture', 'interior', 'bedroom', 'dressing_table', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_brass', options: ['ivory_brass', 'walnut_gold', 'blush_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.15, min: 0.95, max: 1.35, step: 0.10 },
        hasSideWings: { type: 'boolean', group: 'structure', default: true },
        hasHollywoodBulbs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ivory Hollywood Vanity', values: { colorway: 'ivory_brass', accentColor: '', widthSpan: 1.15, hasSideWings: true, hasHollywoodBulbs: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Compact Walnut Vanity', values: { colorway: 'walnut_gold', accentColor: '', widthSpan: 0.95, hasSideWings: false, hasHollywoodBulbs: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Wide Blush Dressing Table', values: { colorway: 'blush_studio', accentColor: '', widthSpan: 1.35, hasSideWings: true, hasHollywoodBulbs: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Evening Glow Vanity', values: { colorway: 'ivory_brass', accentColor: '#FF9E2C', widthSpan: 1.25, hasSideWings: true, hasHollywoodBulbs: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Single Illuminated Mirror', values: { colorway: 'walnut_gold', accentColor: '#FFF2A6', widthSpan: 1.15, hasSideWings: false, hasHollywoodBulbs: true, openAmount: 0.2, nightMode: false } }
    },
    relatedAssets: ['upholstered_vanity_stool', 'bedside_nightstand', 'wardrobe_armoire', 'floor_standing_mirror'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_brass', 'walnut_gold', 'blush_studio'], 'ivory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.95, 1.35, 1.15);
    const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
    const hasHollywoodBulbs = options.hasHollywoodBulbs !== undefined ? Boolean(options.hasHollywoodBulbs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasSideWings, hasHollywoodBulbs, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ivory_brass: { body: '#EFE7DA', bodyDark: '#D8CCBA', brass: '#D4A24C', metal: '#474C56', velvet: '#B85D6E', ceramic: '#FFF6E5', bottle: '#F29CB0', glow: '#FFE2A8' },
        walnut_gold: { body: '#7C5130', bodyDark: '#5A381E', brass: '#DCAC56', metal: '#363A42', velvet: '#2F5C55', ceramic: '#EFE3CE', bottle: '#8FD3F4', glow: '#FFAE42' },
        blush_studio: { body: '#E8C5C8', bodyDark: '#CFA4A8', brass: '#D8B064', metal: '#534A54', velvet: '#7D4E6D', ceramic: '#FFF8F4', bottle: '#C9A0DC', glow: '#FFF0C2' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);
    const S = 1.0;

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.56 * S,
        topThick: 0.048 * S,
        apronH: 0.145 * S,
        legH: 0.712 * S,
        drawerW: (widthSpan * 0.42 - 0.03) * S,
        drawerH: 0.112 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.26 * S,
        riserW: Math.min(widthSpan * 0.56, 0.66) * S,
        riserH: 0.042 * S,
        riserD: 0.14 * S,
        mirrorW: Math.min(widthSpan * 0.48, 0.54) * S,
        mirrorH: 0.60 * S,
        mirrorD: 0.048 * S,
        wingW: 0.21 * S,
        wingH: 0.52 * S,
        wingD: 0.036 * S,
        mirrorZ: -0.155 * S,
        mirrorPivotY: 0.76 * S + 0.042 * S + 0.34 * S,
        rBulb: 0.020 * S,
        rKnob: 0.022 * S,
        rCup: 0.036 * S
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matBody = makeMat('mat_vanity_body', 'wood_natural', { color: pal.body, roughness: 0.68, metalness: 0.03 });
    const matBodyDark = makeMat('mat_vanity_trim', 'wood_natural', { color: pal.bodyDark, roughness: 0.74, metalness: 0.03 });
    const matBrass = makeMat('mat_vanity_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_vanity_metal', 'metal_hardware', { color: pal.metal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matVelvet = makeMat('mat_vanity_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matMirror = makeMat('mat_vanity_mirror', 'glass_clear', { color: '#D6E8F2', roughness: 0.08, metalness: 0.44, hdrMetalness: 0.92, clearcoat: 1.0, clearcoatRoughness: 0.06 });
    const matCeramic = makeMat('mat_vanity_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.28, metalness: 0.04 });
    const matGlassTint = makeMat('mat_vanity_perfume', 'glass_clear', { color: pal.bottle, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide });
    const matBulb = makeMat('mat_vanity_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMirrorSheen = makeCanvasDecal('decal_mirror_sheen', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.28)');
        grad.addColorStop(0.32, 'rgba(255,255,255,0.04)');
        grad.addColorStop(0.65, 'rgba(215,238,255,0.14)');
        grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255,255,255,0.34)';
        ctx.beginPath();
        ctx.moveTo(w * 0.14, 0);
        ctx.lineTo(w * 0.30, 0);
        ctx.lineTo(0, h * 0.46);
        ctx.lineTo(0, h * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.20)';
        ctx.beginPath();
        ctx.moveTo(w * 0.38, 0);
        ctx.lineTo(w * 0.44, 0);
        ctx.lineTo(0, h * 0.66);
        ctx.lineTo(0, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
    }, { size: 512, roughness: 0.08, metalness: 0.10, transparent: true });

    const matPlaqueDecal = makeCanvasDecal('decal_maker_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F5DFB0';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER LUMIERE', w * 0.5, h * 0.40, w - 48);
        ctx.font = '600 22px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('STUDIO SERIES · NO. 08', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vanity_body) matByName.mat_vanity_body.color.set(p.body);
        if (matByName.mat_vanity_trim) matByName.mat_vanity_trim.color.set(p.bodyDark);
        if (matByName.mat_vanity_brass) matByName.mat_vanity_brass.color.set(p.brass);
        if (matByName.mat_vanity_velvet) matByName.mat_vanity_velvet.color.set(p.velvet);
        if (matByName.mat_vanity_ceramic) matByName.mat_vanity_ceramic.color.set(p.ceramic);
        if (matByName.mat_vanity_perfume) matByName.mat_vanity_perfume.color.set(p.bottle);
        if (matByName.mat_vanity_bulb) {
            matByName.mat_vanity_bulb.color.set(g);
            setDayEmissive(matByName.mat_vanity_bulb, g, 0.28);
            setNightEmissive(matByName.mat_vanity_bulb, g, 1.55);
        }
    });

    // 1. Vanity Tabletop & Apron Frame
    const tableGroup = new THREE.Group();
    tableGroup.name = 'vanity_table_group';
    animGroup.add(tableGroup);

    const topMesh = markNamedPart(makeMesh('vanity_tabletop', makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.020 * S, 2, smooth), matBody));
    topMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    tableGroup.add(topMesh);

    const underMolding = makeMesh('vanity_under_molding', makeRoundedBox(L.tableW - 0.04 * S, 0.018 * S, L.tableD - 0.04 * S, 0.006 * S, 1, 2.5), matBodyDark);
    underMolding.position.set(0, L.tableH - L.topThick - 0.006 * S, 0);
    tableGroup.add(underMolding);

    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.004 * S;
    const apronBack = markNamedPart(makeMesh('vanity_apron_back', makeRecessedPanel(L.tableW - 0.12 * S, L.apronH, 0.036 * S, 0.022 * S, 0.014 * S, 0.005 * S), matBody));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + 0.055 * S);
    tableGroup.add(apronBack);

    const rearChannel = makeMesh('vanity_rear_cable_channel', makeRecessedPanel(L.riserW * 0.72, 0.055 * S, 0.052 * S, 0.010 * S, 0.036 * S, 0.004 * S, { upAxis: '+y' }), matDarkMetal);
    rearChannel.position.set(0, apronY - 0.038 * S, -L.tableD * 0.5 + 0.036 * S);
    tableGroup.add(rearChannel);

    const centerDivider = makeMesh('vanity_drawer_divider', makeRoundedBox(0.034 * S, L.apronH, L.tableD - 0.13 * S, 0.006 * S, 1, 2.5), matBodyDark);
    centerDivider.position.set(0, apronY, 0);
    tableGroup.add(centerDivider);

    const drawerBottomRail = makeMesh('vanity_apron_bottom_rail', makeRoundedBox(L.tableW - 0.14 * S, 0.020 * S, L.tableD - 0.14 * S, 0.005 * S, 1, 2.5), matBodyDark);
    drawerBottomRail.position.set(0, apronY - L.apronH * 0.5 + 0.006 * S, 0);
    tableGroup.add(drawerBottomRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`vanity_apron_side_${tag}`, makeRoundedBox(0.034 * S, L.apronH, L.tableD - 0.13 * S, 0.007 * S, 1, 2.5), matBody);
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.072 * S), apronY, 0);
        tableGroup.add(sideApron);
    }

    // 2. Turned Tapered Legs, Brass Ferrules & Stretchers
    const legGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.019 * S, 0.06 * S], [0.025 * S, 0.36 * S],
        [0.033 * S, L.legH - 0.12 * S], [0.030 * S, L.legH - 0.08 * S],
        [0.036 * S, L.legH - 0.03 * S], [0.034 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.021 * S, 0.065 * S], [0.019 * S, 0.070 * S], [0, 0.070 * S]], 12);

    const legX = L.tableW * 0.5 - 0.076 * S;
    const legZ = L.tableD * 0.5 - 0.076 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`vanity_leg_${tag}`, legGeo, matBody));
            leg.position.set(sx * legX, 0, sz * legZ);
            const fer = makeMesh(`vanity_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(sx * legX, 0, sz * legZ);
            tableGroup.add(leg, fer);
        }
        makeStrutBetween(`vanity_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.16 * S, -legZ], [sx * legX, 0.16 * S, legZ], 0.013 * S, matBodyDark, { parent: tableGroup, embed: 0.015 * S });
    }
    makeStrutBetween('vanity_stretcher_back', [-legX, 0.16 * S, -legZ], [legX, 0.16 * S, -legZ], 0.014 * S, matBodyDark, { parent: tableGroup, embed: 0.015 * S });
    legGeo.dispose();
    ferruleGeo.dispose();

    // 3. Twin Sliding Vanity Drawers (Prismatic Slide)
    const drawerCenterX = L.drawerW * 0.5 + 0.030 * S;
    let drawerLOff = null;
    let drawerROff = null;
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ratio = sgn > 0 ? openAmount : openAmount * 0.45;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [sgn * drawerCenterX, apronY, L.tableD * 0.5 - 0.045 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: ratio
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, ratio * L.drawerStroke] });
        if (sgn > 0) drawerLOff = dOff; else drawerROff = dOff;

        const dBox = markNamedPart(makeMesh(`drawer_${tag}_box`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matBodyDark));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dLiner = makeMesh(`drawer_${tag}_liner`, makeRoundedBox(L.drawerW - 0.044 * S, 0.010 * S, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.5), matVelvet);
        dLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
        const dFront = makeMesh(`drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, smooth)), matBody);
        dFront.position.set(0, 0, 0.006 * S);
        const dPlate = makeMesh(`drawer_${tag}_backplate`, makeRoundedBox(0.11 * S, 0.030 * S, 0.008 * S, 0.003 * S, 1, 2.5), matBrass);
        dPlate.position.set(0, 0, 0.020 * S);
        const dPull = makeMesh(`drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matBrass);
        dPull.position.set(0, 0, 0.032 * S);
        dOff.add(dBox, dLiner, dFront, dPlate, dPull);

        if (sgn > 0) {
            const compact = makeMesh('drawer_compact_case', makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.010 * S], [0.034 * S, 0.016 * S], [0, 0.016 * S]], 12), matBrass);
            compact.position.set(-0.04 * S, -L.drawerH * 0.28, -L.drawerD * 0.42);
            dOff.add(compact);
        }
    }

    // 4. Mirror Riser Plinth & Rear Brass Trunnion Yoke (Clear of Side Wings)
    const riserMesh = markNamedPart(makeMesh('mirror_riser_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.012 * S, 2, smooth)), matBody));
    riserMesh.position.set(0, L.tableH + L.riserH * 0.5 - 0.006 * S, L.mirrorZ - 0.022 * S);
    animGroup.add(riserMesh);

    const dimmerBase = makeMesh('mirror_dimmer_base', makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.008 * S], [0, 0.008 * S]], 12), matDarkMetal);
    dimmerBase.position.set(L.riserW * 0.36, L.tableH + L.riserH - 0.008 * S, L.mirrorZ + 0.014 * S);
    const dimmerDial = makeMesh('mirror_dimmer_dial', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.015 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 12), matBrass);
    dimmerDial.position.set(L.riserW * 0.36, L.tableH + L.riserH - 0.002 * S, L.mirrorZ + 0.014 * S);
    animGroup.add(dimmerBase, dimmerDial);

    const yokeX = L.mirrorW * 0.24;
    const yokeBaseY = L.tableH + L.riserH - 0.012 * S;
    const yokeZ = L.mirrorZ - 0.068 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const collar = makeMesh(`yoke_collar_${tag}`, makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]], 12), matBrass);
        collar.position.set(sgn * yokeX, yokeBaseY, yokeZ);
        animGroup.add(collar);
        makeStrutBetween(`yoke_post_${tag}`, [sgn * yokeX, yokeBaseY + 0.01 * S, yokeZ], [sgn * yokeX, L.mirrorPivotY, yokeZ], 0.013 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween(`yoke_arm_${tag}`, [sgn * yokeX, L.mirrorPivotY, yokeZ], [sgn * yokeX, L.mirrorPivotY, L.mirrorZ - 0.012 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        const tensionKnob = makeMesh(`yoke_knob_${tag}`, makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob, 0.018 * S], [L.rKnob * 0.72, 0.024 * S], [0, 0.024 * S]], 12), matBrass);
        tensionKnob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        tensionKnob.position.set(sgn * (yokeX + 0.010 * S), L.mirrorPivotY, yokeZ);
        animGroup.add(tensionKnob);
    }
    makeStrutBetween('yoke_crossbar', [-yokeX, L.mirrorPivotY - 0.14 * S, yokeZ], [yokeX, L.mirrorPivotY - 0.14 * S, yokeZ], 0.011 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S });

    // Braided rear power cord from mirror hub to rear cable channel
    const cordGeo = makeTaperedTube([
        [0, L.mirrorPivotY - 0.05 * S, L.mirrorZ - 0.026 * S],
        [0.03 * S, L.tableH + 0.12 * S, yokeZ - 0.025 * S],
        [0.01 * S, L.tableH - 0.02 * S, -L.tableD * 0.5 + 0.035 * S],
        [0, apronY - 0.035 * S, -L.tableD * 0.5 + 0.038 * S]
    ], 0.007 * S, 16, 8);
    const cordMesh = makeMesh('vanity_rear_power_cord', cordGeo, matDarkMetal);
    animGroup.add(cordMesh);

    // 5. Tilting Center Mirror Assembly
    const mirrorTiltPivot = markNamedPart(mountPivotAtLocal('mirror_tilt_pivot', animGroup, [0, L.mirrorPivotY, L.mirrorZ], {
        role: 'mirror_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 20] }
    }));
    const mirrorOff = makeOffsetGroup(mirrorTiltPivot, 'mirror_tilt_offset', { rot: [-0.05, 0, 0] });

    const frameBorder = 0.044 * S;
    const mirrorFrame = markNamedPart(makeMesh('mirror_frame_center', bakeConvexEdgeHighlight(makeRecessedPanel(L.mirrorW, L.mirrorH, L.mirrorD, frameBorder, 0.020 * S, 0.008 * S)), matBody));
    mirrorOff.add(mirrorFrame);

    const innerBezel = makeMesh('mirror_bezel_center', makeRecessedPanel(L.mirrorW - frameBorder * 1.55, L.mirrorH - frameBorder * 1.55, 0.014 * S, 0.012 * S, 0.010 * S, 0.003 * S), matBrass);
    innerBezel.position.set(0, 0, L.mirrorD * 0.5 - 0.012 * S);
    mirrorOff.add(innerBezel);

    const glassW = L.mirrorW - frameBorder * 2.02;
    const glassH = L.mirrorH - frameBorder * 2.02;
    const mirrorGlass = markNamedPart(makeMesh('mirror_glass_center', makeRoundedBox(glassW, glassH, 0.014 * S, 0.003 * S, 1, 2.5), matMirror));
    mirrorGlass.position.set(0, 0, 0.005 * S);
    mirrorOff.add(mirrorGlass);
    mountSurfaceDecal('mirror_sheen_center', mirrorGlass, matMirrorSheen, [glassW * 0.94, glassH * 0.94], { face: '+z', surfaceOffset: 0.0045, parent: mirrorOff });

    // Rear mirror backing panel & brass maker's nameplate (BACK 3/4 detail)
    const mirrorBackPanel = makeMesh('mirror_back_panel', makeRecessedPanel(L.mirrorW - 0.07 * S, L.mirrorH - 0.07 * S, 0.018 * S, 0.024 * S, 0.009 * S, 0.004 * S), matBodyDark);
    mirrorBackPanel.rotation.y = Math.PI;
    mirrorBackPanel.position.set(0, 0, -L.mirrorD * 0.5 - 0.004 * S);
    mirrorOff.add(mirrorBackPanel);

    const plaqueMesh = makeMesh('mirror_back_plaque', makeRoundedBox(0.16 * S, 0.060 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    mountOnBounds(plaqueMesh, mirrorBackPanel, '-z', 0.002 * S, [0, 0.14 * S, 0], mirrorOff);
    mountSurfaceDecal('mirror_plaque_text', plaqueMesh, matPlaqueDecal, [0.145 * S, 0.050 * S], { face: '-z', surfaceOffset: 0.0045, parent: mirrorOff });

    // 6. Optional Hollywood Vanity Bulbs
    if (hasHollywoodBulbs) {
        const bulbSocketGeo = makeLatheProfile([[0, 0], [L.rBulb * 0.72, 0], [L.rBulb * 0.80, 0.014 * S], [0, 0.014 * S]], 10);
        const bulbGlobeGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
        const sideX = L.mirrorW * 0.5 - frameBorder * 0.50;
        const topY = L.mirrorH * 0.5 - frameBorder * 0.50;
        const bulbCoords = [
            [-sideX, -0.18 * S], [-sideX, 0.0], [-sideX, 0.18 * S],
            [sideX, -0.18 * S], [sideX, 0.0], [sideX, 0.18 * S],
            [-L.mirrorW * 0.18, topY], [L.mirrorW * 0.18, topY]
        ];
        bulbCoords.forEach(([bx, by], idx) => {
            const sock = makeMesh(`bulb_socket_${idx + 1}`, bulbSocketGeo, matBrass);
            sock.rotation.x = Math.PI * 0.5;
            sock.position.set(bx, by, L.mirrorD * 0.5 - 0.002 * S);
            const globe = makeMesh(`bulb_globe_${idx + 1}`, bulbGlobeGeo, matBulb, false);
            globe.position.set(bx, by, L.mirrorD * 0.5 + 0.022 * S);
            mirrorOff.add(sock, globe);
        });
        bulbSocketGeo.dispose();
        bulbGlobeGeo.dispose();
    }

    // 7. Optional Hinged Tri-Fold Side Wing Mirrors
    if (hasSideWings) {
        const hingeGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.048 * S], [0, 0.048 * S]], 10);
        const wBorder = 0.028 * S;
        const wGlassW = L.wingW - wBorder * 2.02;
        const wGlassH = L.wingH - wBorder * 2.02;

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingeX = sgn * (L.mirrorW * 0.5 + 0.008 * S);
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, mirrorOff, [hingeX, -0.01 * S, 0], {
                role: 'wing_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: sgn > 0 ? { y: [-75, 15] } : { y: [-15, 75] }
            }));
            const wingOff = makeOffsetGroup(wingPivot, `wing_${tag}_offset`, { rot: [0, sgn > 0 ? -0.44 : 0.44, 0] });

            for (const hy of [-0.14 * S, 0.14 * S]) {
                const knuckle = makeMesh(`wing_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
                knuckle.position.set(hingeX, hy - 0.024 * S, 0);
                mirrorOff.add(knuckle);
            }

            const wFrame = markNamedPart(makeMesh(`mirror_wing_frame_${tag}`, bakeConvexEdgeHighlight(makeRecessedPanel(L.wingW, L.wingH, L.wingD, wBorder, 0.015 * S, 0.006 * S)), matBody));
            wFrame.position.set(sgn * (L.wingW * 0.5 + 0.006 * S), 0, 0);
            const wGlass = makeMesh(`mirror_wing_glass_${tag}`, makeRoundedBox(wGlassW, wGlassH, 0.012 * S, 0.002 * S, 1, 2.5), matMirror);
            wGlass.position.set(sgn * (L.wingW * 0.5 + 0.006 * S), 0, 0.004 * S);
            const wBack = makeMesh(`mirror_wing_back_${tag}`, makeRecessedPanel(L.wingW - 0.044 * S, L.wingH - 0.044 * S, 0.012 * S, 0.016 * S, 0.006 * S, 0.003 * S), matBodyDark);
            wBack.rotation.y = Math.PI;
            wBack.position.set(sgn * (L.wingW * 0.5 + 0.006 * S), 0, -L.wingD * 0.5 - 0.003 * S);
            wingOff.add(wFrame, wGlass, wBack);
        }
        hingeGeo.dispose();
    }

    // 8. Asymmetric Tabletop Storytelling Props (Jewelry Tray, Perfume Bottle, Brush Cup)
    const propR = L.tableW * 0.34;
    const trayMesh = makeMesh('vanity_jewelry_tray', makeRecessedPanel(0.18 * S, 0.020 * S, 0.13 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matBrass);
    trayMesh.position.set(-propR, L.tableH + 0.008 * S, 0.08 * S);
    trayMesh.rotation.y = (rand() - 0.5) * 0.10;
    animGroup.add(trayMesh);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.024 * S], [0.026 * S, 0.056 * S],
        [0.011 * S, 0.068 * S], [0.011 * S, 0.080 * S], [0, 0.080 * S]
    ], 12);
    const perfumeBody = makeMesh('vanity_perfume_bottle', bottleGeo, matGlassTint);
    perfumeBody.position.set(-propR - 0.032 * S, L.tableH + 0.009 * S, 0.072 * S);
    const perfumeCap = makeMesh('vanity_perfume_cap', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 10), matBrass);
    perfumeCap.position.set(-propR - 0.032 * S, L.tableH + 0.085 * S, 0.072 * S);
    const lipstickBase = makeMesh('vanity_lipstick_tube', makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.048 * S], [0.008 * S, 0.052 * S], [0, 0.052 * S]], 10), matBrass);
    lipstickBase.position.set(-propR + 0.036 * S, L.tableH + 0.009 * S, 0.095 * S);
    const lipstickTip = makeMesh('vanity_lipstick_tip', makeLatheProfile([[0, 0], [0.007 * S, 0], [0.006 * S, 0.016 * S], [0, 0.022 * S]], 10), matVelvet);
    lipstickTip.position.set(-propR + 0.036 * S, L.tableH + 0.058 * S, 0.095 * S);
    animGroup.add(perfumeBody, perfumeCap, lipstickBase, lipstickTip);
    bottleGeo.dispose();

    const cupX = propR;
    const cupZ = 0.05 * S;
    const cupMesh = makeMesh('vanity_brush_cup', makeLatheProfile([
        [0, 0], [L.rCup * 0.85, 0], [L.rCup, 0.02 * S], [L.rCup * 0.96, 0.095 * S],
        [L.rCup * 0.82, 0.095 * S], [L.rCup * 0.78, 0.018 * S], [0, 0.018 * S]
    ], 14), matCeramic);
    cupMesh.position.set(cupX, L.tableH - 0.002 * S, cupZ);
    animGroup.add(cupMesh);

    const brushGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.006 * S, 0.105 * S], [0.012 * S, 0.135 * S], [0.010 * S, 0.152 * S], [0, 0.156 * S]], 10);
    for (const [idx, angZ, angX, ox] of [[1, 0.16, -0.08, -0.008 * S], [2, -0.18, 0.10, 0.010 * S]]) {
        const brush = makeMesh(`vanity_makeup_brush_${idx}`, brushGeo, idx === 1 ? matBodyDark : matVelvet);
        brush.position.set(cupX + ox, L.tableH + 0.016 * S, cupZ);
        brush.rotation.set(angX, 0, angZ);
        animGroup.add(brush);
    }
    brushGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerLOff) addSocket('interior_socket', drawerLOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    if (drawerROff) addSocket('slot_1', drawerROff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(tableGroup, { name: 'col_vanity_table', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(mirrorOff, { name: 'col_vanity_mirror', type: 'box', parentNode: mirrorTiltPivot, layer: 'prop' });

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