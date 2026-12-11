// Asset: cocktail_muddler | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan barware cocktail muddler with interchangeable crusher head & optional mixology coaster

export const meta = {
    id: 'cocktail_muddler',
    name: 'Artisan Cocktail Muddler',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_tool', 'barware_muddler'],
    sceneTags: ['cocktail', 'muddler', 'barware', 'culinary', 'food', 'pickup', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'steel_obsidian', 'copper_rosewood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        toothStyle: { type: 'select', group: 'structure', default: 'diamond_studs', options: ['diamond_studs', 'radial_flutes', 'flat_mortar'] },
        hasBarCoaster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Brass Barware', values: { colorway: 'walnut_brass', accentColor: '', bodyHeight: 0.42, toothStyle: 'diamond_studs', hasBarCoaster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Steel Muddler', values: { colorway: 'steel_obsidian', accentColor: '', bodyHeight: 0.34, toothStyle: 'flat_mortar', hasBarCoaster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Copper Rosewood', values: { colorway: 'copper_rosewood', accentColor: '', bodyHeight: 0.52, toothStyle: 'diamond_studs', hasBarCoaster: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Speakeasy Night Lounge', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', bodyHeight: 0.44, toothStyle: 'radial_flutes', hasBarCoaster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Fluted Steel Bar Tool', values: { colorway: 'steel_obsidian', accentColor: '#3FB950', bodyHeight: 0.46, toothStyle: 'radial_flutes', hasBarCoaster: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['boston_cocktail_shaker', 'brass_jigger_measure', 'hawthorne_bar_strainer', 'crystal_rocks_glass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'steel_obsidian', 'copper_rosewood'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.32, 0.54, 0.42);
    const toothStyle = pick(options.toothStyle, ['diamond_studs', 'radial_flutes', 'flat_mortar'], 'diamond_studs');
    const hasBarCoaster = options.hasBarCoaster !== undefined ? Boolean(options.hasBarCoaster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, toothStyle, hasBarCoaster, nightMode, scale: S });

    const PALETTES = {
        walnut_brass: { body: '#8C5832', head: '#5A361D', metal: '#D4A24C', grip: '#4A2E1B', coaster: '#6E4726', cork: '#B88958', glow: '#FF9E2C' },
        steel_obsidian: { body: '#AEB8C4', head: '#2B313B', metal: '#DCE4EC', grip: '#242933', coaster: '#3A414A', cork: '#7A828E', glow: '#00E5FF' },
        copper_rosewood: { body: '#7A352A', head: '#4E221B', metal: '#D98254', grip: '#3F1D17', coaster: '#5C2A22', cork: '#C29463', glow: '#FF7B3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const coasterH = hasBarCoaster ? 0.024 * S : 0;
    const coasterTopY = hasBarCoaster ? coasterH - 0.002 * S : 0;
    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        coasterH,
        coasterTopY,
        baseY: coasterTopY,
        muddlerZ: hasBarCoaster ? -0.015 * S : 0,
        rHead: 0.046 * S,
        rWaist: 0.024 * S,
        rGrip: 0.036 * S,
        rUpperNeck: 0.029 * S,
        rPommel: 0.044 * S,
        rCap: 0.030 * S,
        toothH: 0.014 * S,
        rCoaster: 0.145 * S,
        rInlay: 0.122 * S
    });

    const isSteel = colorway === 'steel_obsidian';
    const matBody = makeMat('mat_muddler_body', isSteel ? 'metal_hardware' : 'wood_natural', {
        color: pal.body,
        roughness: isSteel ? 0.28 : 0.68,
        metalness: isSteel ? 0.56 : 0.03,
        hdrMetalness: isSteel ? 0.90 : 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matHead = makeMat('mat_muddler_head', 'secondary_trim', {
        color: pal.head, roughness: 0.52, metalness: 0.04, microKind: isSteel ? 'rubber' : 'wood'
    });
    const matMetal = makeMat('mat_muddler_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_muddler_grip', 'cloth_accent', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: isSteel ? 'knurled_grip' : 'leather'
    });
    const matCoaster = makeMat('mat_muddler_coaster', 'wood_natural', {
        color: pal.coaster, roughness: 0.72, metalness: 0.03
    });
    const matCork = makeMat('mat_muddler_cork', 'stone_mineral', {
        color: pal.cork, roughness: 0.88, metalness: 0.0, microKind: 'cork'
    });
    const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', {
        color: '#4CA63B', roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matLimeFlesh = makeMat('mat_lime_flesh', 'organic_skin', {
        color: '#B8E858', roughness: 0.16, metalness: 0.02, aoMode: 'warm'
    });
    const matMint = makeMat('mat_mint_leaf', 'organic_skin', {
        color: '#2F8A47', roughness: 0.30, metalness: 0.02, aoMode: 'warm'
    });
    const matSugar = makeMat('mat_sugar_cube', 'stone_mineral', {
        color: '#F7F2E8', roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_muddler_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        const steel = applied.colorway === 'steel_obsidian';
        if (matByName.mat_muddler_body) {
            matByName.mat_muddler_body.color.set(p.body);
            setBasePbr(matByName.mat_muddler_body, {
                roughness: steel ? 0.28 : 0.68,
                metalness: steel ? 0.56 : 0.03,
                hdrMetalness: steel ? 0.90 : 0.04
            });
        }
        if (matByName.mat_muddler_head) matByName.mat_muddler_head.color.set(p.head);
        if (matByName.mat_muddler_metal) matByName.mat_muddler_metal.color.set(p.metal);
        if (matByName.mat_muddler_grip) matByName.mat_muddler_grip.color.set(p.grip);
        if (matByName.mat_muddler_coaster) matByName.mat_muddler_coaster.color.set(p.coaster);
        if (matByName.mat_muddler_cork) matByName.mat_muddler_cork.color.set(p.cork);
        if (matByName.mat_muddler_glow) {
            matByName.mat_muddler_glow.color.set(g);
            setDayEmissive(matByName.mat_muddler_glow, g, 0.28);
            setNightEmissive(matByName.mat_muddler_glow, g, 1.45);
        }
    });

    const muddlerGroup = makeGroup('muddler_assembly');
    muddlerGroup.position.set(0, L.baseY, L.muddlerZ);
    animGroup.add(muddlerGroup);

    const yHeadBot = toothStyle === 'diamond_studs' ? L.toothH * 0.72 : 0;
    const yHeadTop = L.bodyH * 0.20;
    const yFerruleBot = yHeadTop - 0.012 * S;
    const yFerruleTop = yHeadTop + 0.022 * S;
    const yGripBot = L.bodyH * 0.36;
    const yGripTop = L.bodyH * 0.64;
    const yPommelBot = L.bodyH * 0.76;
    const yPommelTop = L.bodyH;

    const headGeo = makeLatheProfile([
        [0, yHeadBot],
        [L.rHead * 0.94, yHeadBot],
        [L.rHead, yHeadBot + 0.010 * S],
        [L.rHead * 0.96, yHeadTop * 0.56],
        [L.rHead * 0.72, yHeadTop * 0.88],
        [L.rWaist * 1.06, yHeadTop + 0.010 * S],
        [0, yHeadTop + 0.010 * S]
    ], 20);
    muddlerGroup.add(markNamedPart(makeMesh('muddler_head_body', headGeo, matHead)));
    headGeo.dispose();

    if (toothStyle === 'diamond_studs') {
        const outerToothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.011 * S, L.toothH, 4)));
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rPos = L.rHead * 0.70;
            const tooth = makeMesh(`muddler_tooth_outer_${i + 1}`, outerToothGeo, matHead);
            tooth.position.set(Math.cos(a) * rPos, L.toothH * 0.5, Math.sin(a) * rPos);
            tooth.rotation.set(Math.PI, a + Math.PI * 0.25, 0);
            muddlerGroup.add(tooth);
        }
        outerToothGeo.dispose();

        const innerToothGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.009 * S, L.toothH * 0.95, 4)));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const rPos = L.rHead * 0.30;
            const tooth = makeMesh(`muddler_tooth_inner_${i + 1}`, innerToothGeo, matHead);
            tooth.position.set(Math.cos(a) * rPos, L.toothH * 0.48, Math.sin(a) * rPos);
            tooth.rotation.set(Math.PI, a, 0);
            muddlerGroup.add(tooth);
        }
        innerToothGeo.dispose();
    } else if (toothStyle === 'radial_flutes') {
        const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, yHeadTop * 0.62, 0.014 * S, 0.003 * S, 2, 2.4));
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            const flute = makeMesh(`muddler_head_flute_${i + 1}`, fluteGeo, matHead);
            flute.position.set(Math.cos(a) * (L.rHead * 0.94), yHeadTop * 0.36, Math.sin(a) * (L.rHead * 0.94));
            flute.rotation.y = -a + Math.PI * 0.5;
            muddlerGroup.add(flute);
        }
        fluteGeo.dispose();
    } else {
        const mortarBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rHead * 1.04, 0], [L.rHead * 1.06, 0.016 * S], [L.rHead * 0.96, 0.024 * S], [0, 0.024 * S]
        ], 18));
        muddlerGroup.add(makeMesh('muddler_mortar_base', mortarBaseGeo, matMetal));
        mortarBaseGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.5));
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const lug = makeMesh(`muddler_mortar_lug_${i + 1}`, lugGeo, matHead);
            lug.position.set(Math.cos(a) * (L.rHead * 0.98), 0.014 * S, Math.sin(a) * (L.rHead * 0.98));
            lug.rotation.y = -a;
            muddlerGroup.add(lug);
        }
        lugGeo.dispose();
    }

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist * 0.95, yFerruleBot],
        [L.rWaist * 1.32, yFerruleBot + 0.004 * S],
        [L.rWaist * 1.34, yFerruleTop - 0.004 * S],
        [L.rWaist * 0.95, yFerruleTop],
        [L.rWaist * 0.95, yFerruleBot]
    ], 18));
    muddlerGroup.add(markNamedPart(makeMesh('muddler_head_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rivet = makeMesh(`muddler_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
        rivet.position.set(Math.cos(a) * (L.rWaist * 1.32), (yFerruleBot + yFerruleTop) * 0.5, Math.sin(a) * (L.rWaist * 1.32));
        muddlerGroup.add(rivet);
    }
    rivetGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, yHeadTop],
        [L.rWaist, yHeadTop],
        [L.rWaist * 1.06, L.bodyH * 0.30],
        [L.rGrip * 0.96, yGripBot],
        [L.rGrip, L.bodyH * 0.50],
        [L.rGrip * 0.94, yGripTop],
        [L.rUpperNeck, L.bodyH * 0.72],
        [L.rUpperNeck * 1.08, yPommelBot + 0.008 * S],
        [0, yPommelBot + 0.008 * S]
    ], 20);
    muddlerGroup.add(markNamedPart(makeMesh('muddler_handle_shaft', shaftGeo, matBody)));
    shaftGeo.dispose();

    const gripGeo = makeLatheProfile([
        [L.rGrip * 0.92, yGripBot],
        [L.rGrip * 1.06, yGripBot + 0.008 * S],
        [L.rGrip * 1.09, L.bodyH * 0.50],
        [L.rGrip * 1.05, yGripTop - 0.008 * S],
        [L.rGrip * 0.90, yGripTop],
        [L.rGrip * 0.92, yGripBot]
    ], 20);
    muddlerGroup.add(markNamedPart(makeMesh('muddler_grip_sleeve', gripGeo, matGrip)));
    gripGeo.dispose();

    const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGrip * 0.94, 0],
        [L.rGrip * 1.14, 0.003 * S],
        [L.rGrip * 1.14, 0.011 * S],
        [L.rGrip * 0.94, 0.014 * S],
        [L.rGrip * 0.94, 0]
    ], 18));
    const gripRingBot = makeMesh('muddler_grip_ring_bot', gripRingGeo, matMetal);
    gripRingBot.position.y = yGripBot - 0.006 * S;
    const gripRingTop = makeMesh('muddler_grip_ring_top', gripRingGeo, matMetal);
    gripRingTop.position.y = yGripTop - 0.008 * S;
    muddlerGroup.add(gripRingBot, gripRingTop);
    gripRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    for (const [label, sz] of [['f', 1], ['b', -1]]) {
        const stud = makeMesh(`muddler_grip_stud_${label}`, studGeo, matMetal);
        stud.position.set(0, L.bodyH * 0.50, sz * (L.rGrip * 1.08));
        muddlerGroup.add(stud);
    }
    studGeo.dispose();

    const bailY = L.bodyH * 0.71;
    const bailBoss = makeMesh('muddler_bail_boss', makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.5), matMetal);
    bailBoss.position.set(L.rUpperNeck * 0.94, bailY, 0);
    muddlerGroup.add(bailBoss);

    const bailRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0036 * S, 8, 16);
    const bailRing = markNamedPart(makeMesh('muddler_bail_ring', bailRingGeo, matMetal));
    bailRing.position.set(L.rUpperNeck + 0.014 * S, bailY - 0.004 * S, 0);
    bailRing.rotation.set(0.18, 0, -0.22);
    muddlerGroup.add(bailRing);
    bailRingGeo.dispose();

    const loopPts = [
        [L.rUpperNeck + 0.016 * S, bailY - 0.012 * S, 0.004 * S],
        [L.rUpperNeck + 0.028 * S, bailY - 0.042 * S, 0.008 * S],
        [L.rUpperNeck + 0.024 * S, bailY - 0.068 * S, 0],
        [L.rUpperNeck + 0.028 * S, bailY - 0.042 * S, -0.008 * S],
        [L.rUpperNeck + 0.016 * S, bailY - 0.012 * S, -0.004 * S]
    ];
    const lanyardGeo = makeTaperedTube(loopPts, 0.0042 * S, 12, 6, { profile: 'strap' });
    muddlerGroup.add(markNamedPart(makeMesh('muddler_lanyard_loop', lanyardGeo, matGrip)));
    lanyardGeo.dispose();

    const pommelGeo = makeLatheProfile([
        [0, yPommelBot],
        [L.rUpperNeck * 1.02, yPommelBot],
        [L.rPommel * 0.92, yPommelBot + (yPommelTop - yPommelBot) * 0.28],
        [L.rPommel, yPommelBot + (yPommelTop - yPommelBot) * 0.58],
        [L.rPommel * 0.88, yPommelTop - 0.012 * S],
        [L.rCap, yPommelTop],
        [0, yPommelTop]
    ], 20);
    const pommelMesh = markNamedPart(makeMesh('muddler_pommel_dome', pommelGeo, matBody));
    muddlerGroup.add(pommelMesh);
    pommelGeo.dispose();

    const glowRingGeo = makeLatheProfile([
        [L.rPommel * 0.84, yPommelTop - 0.016 * S],
        [L.rPommel * 0.94, yPommelTop - 0.014 * S],
        [L.rPommel * 0.94, yPommelTop - 0.008 * S],
        [L.rPommel * 0.84, yPommelTop - 0.006 * S],
        [L.rPommel * 0.84, yPommelTop - 0.016 * S]
    ], 18);
    muddlerGroup.add(makeMesh('muddler_pommel_glow_ring', glowRingGeo, matGlow, false));
    glowRingGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCap * 0.86, yPommelTop - 0.004 * S],
        [L.rCap * 1.08, yPommelTop - 0.004 * S],
        [L.rCap * 1.08, yPommelTop + 0.006 * S],
        [L.rCap * 0.88, yPommelTop + 0.006 * S],
        [L.rCap * 0.86, yPommelTop - 0.004 * S]
    ], 18));
    muddlerGroup.add(markNamedPart(makeMesh('muddler_pommel_bezel', bezelGeo, matMetal)));
    bezelGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_muddler_medallion_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#241B14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRAFT', cx, cy - 36, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(cx - 88, cy - 2, 176, 8);
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('MIXOLOGY', cx, cy + 46, w * 0.64);
    }, { size: 512, clipCircle: true, roughness: 0.26, metalness: 0.45 });
    const medallionDiam = L.rCap * 2 * 0.86;
    mountSurfaceDecal('muddler_pommel_medallion', pommelMesh, matMedallion, [medallionDiam, medallionDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: muddlerGroup
    });

    if (hasBarCoaster) {
        const coasterGroup = makeGroup('muddler_coaster_assembly');
        animGroup.add(coasterGroup);

        const coasterGeo = makeLatheProfile([
            [0, 0],
            [L.rCoaster * 0.92, 0],
            [L.rCoaster, 0.006 * S],
            [L.rCoaster, L.coasterH - 0.004 * S],
            [L.rCoaster * 0.96, L.coasterH],
            [L.rInlay + 0.003 * S, L.coasterH],
            [L.rInlay, L.coasterH - 0.006 * S],
            [0, L.coasterH - 0.006 * S]
        ], 24);
        coasterGroup.add(markNamedPart(makeMesh('coaster_wood_base', coasterGeo, matCoaster)));
        coasterGeo.dispose();

        const corkGeo = makeLatheProfile([
            [0, L.coasterH - 0.007 * S],
            [L.rInlay - 0.002 * S, L.coasterH - 0.007 * S],
            [L.rInlay - 0.002 * S, L.coasterTopY],
            [0, L.coasterTopY]
        ], 22);
        coasterGroup.add(markNamedPart(makeMesh('coaster_cork_inlay', corkGeo, matCork)));
        corkGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCoaster - 0.002 * S, 0.006 * S],
            [L.rCoaster + 0.005 * S, 0.008 * S],
            [L.rCoaster + 0.005 * S, L.coasterH - 0.006 * S],
            [L.rCoaster - 0.002 * S, L.coasterH - 0.004 * S],
            [L.rCoaster - 0.002 * S, 0.006 * S]
        ], 24));
        coasterGroup.add(markNamedPart(makeMesh('coaster_brass_rim', rimGeo, matMetal)));
        rimGeo.dispose();

        const coasterGlowGeo = makeLatheProfile([
            [L.rCoaster - 0.004 * S, 0.002 * S],
            [L.rCoaster + 0.002 * S, 0.003 * S],
            [L.rCoaster + 0.002 * S, 0.007 * S],
            [L.rCoaster - 0.004 * S, 0.006 * S],
            [L.rCoaster - 0.004 * S, 0.002 * S]
        ], 22);
        coasterGroup.add(makeMesh('coaster_night_ring', coasterGlowGeo, matGlow, false));
        coasterGlowGeo.dispose();

        const bumperGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bumper = makeMesh(`coaster_rim_stud_${i + 1}`, bumperGeo, matMetal);
            bumper.position.set(Math.cos(a) * (L.rCoaster + 0.004 * S), L.coasterH * 0.52, Math.sin(a) * (L.rCoaster + 0.004 * S));
            coasterGroup.add(bumper);
        }
        bumperGeo.dispose();

        const limeGroup = makeGroup('garnish_lime_wedge');
        limeGroup.position.set(0.068 * S, L.coasterTopY + 0.014 * S, 0.052 * S);
        limeGroup.rotation.set(0.06 + (rand() - 0.5) * 0.06, -0.58, 0.14);
        coasterGroup.add(limeGroup);

        const rLime = 0.028 * S;
        const rindPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = (i / 10) * Math.PI;
            rindPts.push([Math.cos(t) * rLime, -Math.sin(t) * rLime]);
        }
        for (let i = 10; i >= 0; i--) {
            const t = (i / 10) * Math.PI;
            rindPts.push([Math.cos(t) * (rLime * 0.80), -Math.sin(t) * (rLime * 0.80)]);
        }
        const rindGeo = makeBeveledExtrude(rindPts, 0.018 * S, 0.0025 * S, { bevelSegments: 2 });
        limeGroup.add(markNamedPart(makeMesh('lime_wedge_rind', rindGeo, matLimeRind)));
        rindGeo.dispose();

        const fleshPts = [[0, 0]];
        for (let i = 0; i <= 8; i++) {
            const t = (i / 8) * Math.PI;
            fleshPts.push([Math.cos(t) * (rLime * 0.82), -Math.sin(t) * (rLime * 0.82)]);
        }
        const fleshGeo = makeBeveledExtrude(fleshPts, 0.014 * S, 0.002 * S, { bevelSegments: 2 });
        limeGroup.add(makeMesh('lime_wedge_flesh', fleshGeo, matLimeFlesh));
        fleshGeo.dispose();

        const mintBaseX = -0.066 * S;
        const mintBaseZ = 0.050 * S;
        const leafGeo = makeCurvedPatch(0.024 * S, 0.036 * S, 0.003 * S, 0.25, 0.18, { segX: 6, segY: 6, oval: 0.92 });
        for (const [li, dx, dy, dz, rx, ry, rz] of [
            [1, 0, 0.006, 0, -1.32, 0.35, 0.08],
            [2, -0.014, 0.009, -0.008, -1.24, 1.45, -0.10],
            [3, 0.012, 0.011, 0.010, -1.28, -0.75, 0.12]
        ]) {
            const leaf = makeMesh(`garnish_mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(mintBaseX + dx * S, L.coasterTopY + dy * S, mintBaseZ + dz * S);
            leaf.rotation.set(rx + (rand() - 0.5) * 0.05, ry, rz);
            coasterGroup.add(leaf);
        }
        leafGeo.dispose();

        const stemGeo = makeTaperedTube([
            [mintBaseX - 0.006 * S, L.coasterTopY + 0.004 * S, mintBaseZ + 0.006 * S],
            [mintBaseX + 0.004 * S, L.coasterTopY + 0.008 * S, mintBaseZ - 0.004 * S],
            [mintBaseX + 0.010 * S, L.coasterTopY + 0.005 * S, mintBaseZ - 0.014 * S]
        ], 0.0024 * S, 8, 6);
        coasterGroup.add(makeMesh('garnish_mint_stem', stemGeo, matLimeRind));
        stemGeo.dispose();

        const sugarGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.003 * S, 2, 2.35);
        const cube1 = makeMesh('garnish_sugar_cube_1', sugarGeo, matSugar);
        cube1.position.set(0.004 * S, L.coasterTopY + 0.009 * S, 0.078 * S);
        cube1.rotation.y = 0.28 + (rand() - 0.5) * 0.10;
        const cube2 = makeMesh('garnish_sugar_cube_2', sugarGeo, matSugar);
        cube2.position.set(0.024 * S, L.coasterTopY + 0.009 * S, 0.084 * S);
        cube2.rotation.y = -0.42 + (rand() - 0.5) * 0.10;
        coasterGroup.add(cube1, cube2);
        sugarGeo.dispose();

        addAutoCollider(coasterGroup, { name: 'col_muddler_coaster', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + L.bodyH * 0.50, L.muddlerZ], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.baseY + L.bodyH * 0.50, L.muddlerZ], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(muddlerGroup, { name: 'col_muddler_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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