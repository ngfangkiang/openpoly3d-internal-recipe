// Asset: stainless_surgical_scalpel | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z cutting edge)
// 5-layer surgical stainless construction: machined core, faceted No.10 blade, sculpted bolster, knurled elastomer grip, optical LED & autoclave tag.

export const meta = {
    id: 'stainless_surgical_scalpel',
    name: 'Stainless Surgical Scalpel',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'precision_tool', 'energy_core'],
    sceneTags: ['scalpel', 'surgical', 'medical', 'stainless', 'blade', 'tool', 'clinical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'brushed_steel', options: ['brushed_steel', 'titanium_black', 'gold_micro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.21, min: 0.15, max: 0.27, step: 0.02 },
        bolsterWidth: { type: 'number', group: 'proportion', default: 0.084, min: 0.066, max: 0.106, step: 0.008 },
        attachmentMode: { type: 'select', group: 'structure', default: 'full_clinical', options: ['clean_standard', 'led_only', 'full_clinical'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Surgical No.10 Pro', values: { finish: 'brushed_steel', accentColor: '', bladeLength: 0.21, bolsterWidth: 0.084, attachmentMode: 'full_clinical', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Precision No.15', values: { finish: 'brushed_steel', accentColor: '', bladeLength: 0.15, bolsterWidth: 0.066, attachmentMode: 'clean_standard', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Gold Micro-Surgery', values: { finish: 'gold_micro', accentColor: '', bladeLength: 0.27, bolsterWidth: 0.106, attachmentMode: 'full_clinical', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night OR Laser Guide', values: { finish: 'titanium_black', accentColor: '#00E5FF', bladeLength: 0.23, bolsterWidth: 0.084, attachmentMode: 'full_clinical', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blackout Tact-Med', values: { finish: 'titanium_black', accentColor: '#FF9E2C', bladeLength: 0.19, bolsterWidth: 0.098, attachmentMode: 'led_only', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['surgical_forceps_tweezer', 'sterile_instrument_tray', 'clinical_autoclave_case', 'field_medkit_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['brushed_steel', 'titanium_black', 'gold_micro'], 'brushed_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.15, 0.27, 0.21);
    const bolsterWidth = clamp(options.bolsterWidth, 0.066, 0.106, 0.084);
    const attachmentMode = pick(options.attachmentMode, ['clean_standard', 'led_only', 'full_clinical'], 'full_clinical');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bolsterWidth, attachmentMode, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        rarity: finish === 'gold_micro' ? 'legendary' : finish === 'titanium_black' ? 'epic' : 'rare'
    });

    const PALETTES = {
        brushed_steel: {
            steel: '#CED8E2',
            blade: '#E4ECF4',
            edge: '#F2F7FC',
            core: '#3A434E',
            grip: '#2B5B6C',
            band: '#2EA8B8',
            tag: '#1D8CA6',
            glow: '#00E5FF'
        },
        titanium_black: {
            steel: '#46505C',
            blade: '#C8D4E0',
            edge: '#E6EFF8',
            core: '#252B33',
            grip: '#2D343E',
            band: '#C93B4B',
            tag: '#B83344',
            glow: '#00E5FF'
        },
        gold_micro: {
            steel: '#D4A84E',
            blade: '#E8EFF6',
            edge: '#F6FAFF',
            core: '#353A44',
            grip: '#34495E',
            band: '#D4A24C',
            tag: '#2F6FD6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.brushed_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasLedIlluminator = attachmentMode === 'led_only' || attachmentMode === 'full_clinical';
    const hasAutoclaveTag = attachmentMode === 'full_clinical';

    const L = strictLayout({
        S,
        handleLen: 0.22 * S,
        handleHalfY: 0.11 * S,
        handleThickX: 0.028 * S,
        handleWidthZ: 0.052 * S,
        bolsterY: 0.128 * S,
        bolsterW: bolsterWidth * S,
        bolsterH: 0.054 * S,
        bolsterThickX: 0.036 * S,
        collarY: 0.158 * S,
        tangBaseY: 0.168 * S,
        tangLen: 0.052 * S,
        bladeBaseY: 0.188 * S,
        bladeLen: bladeLength * S,
        bladeThickX: 0.015 * S,
        bladeWidthZ: 0.052 * S,
        pommelTopY: -0.106 * S,
        pommelBotY: -0.168 * S,
        rCollar: 0.017 * S,
        rRivet: 0.0065 * S,
        rLens: 0.0085 * S,
        tipY: 0.188 * S + bladeLength * S
    });

    const matSteel = makeMat('mat_scalpel_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'none', aoMode: 'cool'
    });
    const matBlade = makeMat('mat_scalpel_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'none', aoMode: 'cool'
    });
    const matEdge = makeMat('mat_scalpel_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.12, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'none'
    });
    const matCore = makeMat('mat_scalpel_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.80,
        weathering: 'subtle'
    });
    const matGrip = makeMat('mat_scalpel_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'knurled_grip'
    });
    const matBand = makeMat('mat_scalpel_band', 'secondary_trim', {
        color: pal.band, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'rubber'
    });
    const matTag = makeMat('mat_scalpel_tag', 'cloth_accent', {
        color: pal.tag, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGem = makeMat('mat_scalpel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.brushed_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scalpel_steel) matByName.mat_scalpel_steel.color.set(p.steel);
        if (matByName.mat_scalpel_blade) matByName.mat_scalpel_blade.color.set(p.blade);
        if (matByName.mat_scalpel_edge) matByName.mat_scalpel_edge.color.set(p.edge);
        if (matByName.mat_scalpel_core) matByName.mat_scalpel_core.color.set(p.core);
        if (matByName.mat_scalpel_grip) matByName.mat_scalpel_grip.color.set(p.grip);
        if (matByName.mat_scalpel_band) matByName.mat_scalpel_band.color.set(p.band);
        if (matByName.mat_scalpel_tag) matByName.mat_scalpel_tag.color.set(p.tag);
        if (matByName.mat_scalpel_gem) {
            matByName.mat_scalpel_gem.color.set(g);
            setDayEmissive(matByName.mat_scalpel_gem, g, 0.32);
            setNightEmissive(matByName.mat_scalpel_gem, g, 1.55);
        }
    });

    const hW = L.handleWidthZ * 0.5;
    const hY = L.handleHalfY;
    const handlePts = [
        [-hW * 0.86, -hY],
        [hW * 0.86, -hY],
        [hW * 1.06, -hY * 0.35],
        [hW * 0.96, hY * 0.38],
        [hW * 0.78, hY],
        [-hW * 0.78, hY],
        [-hW * 0.96, hY * 0.38],
        [-hW * 1.06, -hY * 0.35]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, L.handleThickX, 0.006 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const handleMesh = markNamedPart(makeMesh('scalpel_handle_body', handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleThickX * 0.62, L.handleLen * 1.08, L.handleWidthZ * 1.08, 0.005 * S, 2, 2.45));
    const coreMesh = markNamedPart(makeMesh('scalpel_tang_core', coreGeo, matCore));
    coreMesh.position.set(0, 0.006 * S, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const padThickX = 0.012 * S;
    const padH = 0.112 * S;
    const padZ = 0.036 * S;
    const ribGeo = makeRoundedBox(0.005 * S, 0.007 * S, padZ * 0.68, 0.002 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const padGeo = makeRecessedPanel(padThickX, padH, padZ, 0.004 * S, 0.0035 * S, 0.002 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        });
        const padMesh = markNamedPart(makeMesh(`scalpel_grip_pad_${tag}`, padGeo, matGrip));
        padMesh.position.set(sx * (L.handleThickX * 0.5 + 0.002 * S), -0.012 * S, 0);
        animGroup.add(padMesh);
        padGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ry = -0.048 * S + i * 0.024 * S;
            const rib = makeMesh(`scalpel_grip_rib_${tag}_${i}`, ribGeo, matSteel);
            rib.position.set(sx * (L.handleThickX * 0.5 + 0.0068 * S), ry, 0);
            rib.rotation.x = sx * 0.18;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.014 * S, 0.003 * S],
        [0.024 * S, 0.016 * S],
        [0.026 * S, 0.038 * S],
        [0.020 * S, 0.056 * S],
        [0.017 * S, 0.068 * S],
        [0, 0.068 * S]
    ], 16, [0.76, 1.0, 1.15]), 0.12);
    const pommelMesh = markNamedPart(makeMesh('scalpel_pommel_cap', pommelGeo, matSteel));
    pommelMesh.position.set(0, L.pommelBotY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0],
        [0.0245 * S, 0.002 * S],
        [0.0275 * S, 0.009 * S],
        [0.0245 * S, 0.016 * S],
        [0, 0.018 * S]
    ], 16, [0.78, 1.0, 1.18]);
    const bandMesh = markNamedPart(makeMesh('scalpel_pommel_band', bandGeo, matBand));
    bandMesh.position.set(0, L.pommelTopY - 0.024 * S, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const bw = L.bolsterW * 0.5;
    const bh = L.bolsterH * 0.5;
    const bolsterPts = [
        [-bw * 0.86, -bh * 0.68],
        [bw * 0.72, -bh * 0.82],
        [bw * 1.0, -bh * 0.12],
        [bw * 0.82, bh * 0.78],
        [bw * 0.42, bh],
        [-bw * 0.48, bh * 0.92],
        [-bw * 0.92, bh * 0.34]
    ];
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bolsterPts, L.bolsterThickX, 0.007 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.15);
    const bolsterMesh = markNamedPart(makeMesh('scalpel_bolster_guard', bolsterGeo, matSteel));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 1.18, 0.003 * S],
        [L.rCollar * 1.24, 0.013 * S],
        [L.rCollar * 0.98, 0.024 * S],
        [0, 0.026 * S]
    ], 16, [0.82, 1.0, 1.22]), 0.12);
    const collarMesh = markNamedPart(makeMesh('scalpel_bolster_collar', collarGeo, matCore));
    collarMesh.position.set(0, L.collarY - 0.006 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const thumbGeo = makeRoundedBox(L.bolsterThickX * 0.72, 0.008 * S, 0.012 * S, 0.003 * S, 2, 2.3);
    for (let i = 0; i < 3; i++) {
        const thumb = makeMesh(`scalpel_thumb_ridge_${i}`, thumbGeo, matCore);
        thumb.position.set(0, L.bolsterY - 0.012 * S + i * 0.012 * S, -bw * 0.86);
        animGroup.add(thumb);
    }
    thumbGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bRiv = makeMesh(`scalpel_bolster_rivet_${tag}`, rivetGeo, matBlade);
        bRiv.position.set(sx * (L.bolsterThickX * 0.50), L.bolsterY + 0.002 * S, bw * 0.42);
        animGroup.add(bRiv);

        const pRiv = makeMesh(`scalpel_pommel_rivet_${tag}`, rivetGeo, matBlade);
        pRiv.position.set(sx * (L.handleThickX * 0.46), L.pommelBotY + 0.028 * S, 0);
        animGroup.add(pRiv);
    }
    rivetGeo.dispose();

    const bezelGeo = makeRoundedBox(L.bolsterThickX * 1.12, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.4);
    const bezelMesh = markNamedPart(makeMesh('scalpel_core_bezel', bezelGeo, matCore));
    bezelMesh.position.set(0, L.bolsterY, -bw * 0.12);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY, -bw * 0.12], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0155 * S, 0)));
    corePivot.add(makeMesh('scalpel_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const tangPts = [
        [-0.014 * S, 0],
        [0.014 * S, 0],
        [0.012 * S, L.tangLen * 0.62],
        [0.007 * S, L.tangLen],
        [-0.010 * S, L.tangLen * 0.92],
        [-0.014 * S, L.tangLen * 0.45]
    ];
    const tangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tangPts, L.bladeThickX * 1.48, 0.003 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.12);
    const tangMesh = markNamedPart(makeMesh('scalpel_tang_mount', tangGeo, matCore));
    tangMesh.position.set(0, L.tangBaseY, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const bL = L.bladeLen;
    const bW = L.bladeWidthZ;
    const bladePts = [
        [-bW * 0.34, 0],
        [bW * 0.30, 0],
        [bW * 0.46, bL * 0.18],
        [bW * 0.68, bL * 0.56],
        [bW * 0.58, bL * 0.80],
        [bW * 0.24, bL * 0.95],
        [-bW * 0.16, bL],
        [-bW * 0.26, bL * 0.72],
        [-bW * 0.32, bL * 0.32]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('scalpel_blade_body', bladeGeo, matBlade));
    bladeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgePts = [
        [bW * 0.36, bL * 0.16],
        [bW * 0.54, bL * 0.20],
        [bW * 0.76, bL * 0.56],
        [bW * 0.65, bL * 0.82],
        [bW * 0.28, bL * 0.96],
        [-bW * 0.10, bL * 1.005],
        [bW * 0.16, bL * 0.90],
        [bW * 0.46, bL * 0.74],
        [bW * 0.56, bL * 0.54]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.bladeThickX * 0.58, 0.002 * S, {
        axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
    }), 0.18);
    const edgeMesh = markNamedPart(makeMesh('scalpel_blade_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, L.bladeBaseY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const keyholeGeo = makeRoundedBox(L.bladeThickX * 1.42, 0.032 * S, 0.011 * S, 0.003 * S, 2, 2.3);
    const keyholeMesh = markNamedPart(makeMesh('scalpel_blade_keyhole', keyholeGeo, matCore));
    keyholeMesh.position.set(0, L.bladeBaseY + 0.022 * S, -bW * 0.04);
    animGroup.add(keyholeMesh);
    keyholeGeo.dispose();

    const rulerMat = makeCanvasDecal('mat_scalpel_ruler', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E252D';
        ctx2d.fillRect(4, 4, w - 8, h - 8);
        ctx2d.strokeStyle = '#9FB2C6';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        for (let i = 0; i <= 12; i++) {
            const x = 22 + i * ((w - 44) / 12);
            const tickH = i % 2 === 0 ? 28 : 16;
            ctx2d.beginPath();
            ctx2d.moveTo(x, 10);
            ctx2d.lineTo(x, 10 + tickH);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE8F4';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NO.4 STAINLESS', w * 0.5, h - 22, w - 32);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('scalpel_ruler_decal_l', handleMesh, rulerMat, [0.032 * S, 0.042 * S], {
        face: '+x', offsetUV: [0, 0.072 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('scalpel_ruler_decal_r', handleMesh, rulerMat, [0.032 * S, 0.042 * S], {
        face: '-x', offsetUV: [0, 0.072 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const etchMat = makeCanvasDecal('mat_scalpel_blade_etch', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#384654';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#2B3642';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('10', w * 0.5, h * 0.60, w - 36);
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SURGICAL', w * 0.5, h * 0.84, w - 36);
    }, { width: 192, height: 192, roughness: 0.24, metalness: 0.42 });

    mountSurfaceDecal('scalpel_blade_etch_l', bladeMesh, etchMat, [0.028 * S, 0.042 * S], {
        face: '+x', offsetUV: [0.004 * S, -0.012 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (hasLedIlluminator) {
        const podY = L.bolsterY + 0.024 * S;
        const podZ = -bw * 0.88;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.042 * S, 0.026 * S, 0.006 * S, 2, 2.45));
        const podMesh = markNamedPart(makeMesh('scalpel_led_housing', podGeo, matCore));
        podMesh.position.set(0, podY, podZ);
        animGroup.add(podMesh);
        podGeo.dispose();

        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.022 * S, 0.004 * S, 2, 2.4));
        const hoodMesh = markNamedPart(makeMesh('scalpel_led_hood', hoodGeo, matSteel));
        hoodMesh.position.set(0, podY + 0.024 * S, podZ + 0.003 * S);
        hoodMesh.rotation.x = 0.22;
        animGroup.add(hoodMesh);
        hoodGeo.dispose();

        const lensGeo = new THREE.SphereGeometry(L.rLens, 10, 8);
        for (const sx of [-1, 1]) {
            const lens = makeMesh(`scalpel_led_lens_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGem, false);
            lens.position.set(sx * 0.0075 * S, podY + 0.031 * S, podZ + 0.006 * S);
            animGroup.add(lens);
        }
        lensGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0],
            [0.011 * S, 0.002 * S],
            [0.011 * S, 0.010 * S],
            [0.008 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 12);
        const capMesh = makeMesh('scalpel_led_battery_cap', capGeo, matBand);
        capMesh.position.set(0, podY - 0.024 * S, podZ);
        capMesh.rotation.x = Math.PI;
        animGroup.add(capMesh);
        capGeo.dispose();

        const finGeo = makeRoundedBox(0.034 * S, 0.004 * S, 0.016 * S, 0.0015 * S, 2, 2.2);
        for (let i = 0; i < 2; i++) {
            const fin = makeMesh(`scalpel_led_fin_${i}`, finGeo, matSteel);
            fin.position.set(0, podY - 0.006 * S + i * 0.012 * S, podZ - 0.004 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    if (hasAutoclaveTag) {
        const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 6, 12);
        const ringMesh = markNamedPart(makeMesh('scalpel_autoclave_ring', ringGeo, matSteel));
        ringMesh.position.set(0, L.pommelBotY - 0.008 * S, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const claspGeo = makeRoundedBox(0.012 * S, 0.014 * S, 0.016 * S, 0.003 * S, 2, 2.3);
        const claspMesh = makeMesh('scalpel_autoclave_clasp', claspGeo, matCore);
        claspMesh.position.set(0, L.pommelBotY - 0.020 * S, 0);
        animGroup.add(claspMesh);
        claspGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tagRibbon = makeSkinnedTube('scalpel_autoclave_tag', [
            [0, 0, 0],
            [0.005 * S, -0.052 * S, -0.008 * S],
            [0.009 * S, -0.108 * S, -0.012 * S]
        ], [0.011 * S, 0.018 * S, 0.012 * S], matTag, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tagRibbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_scalpel_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}