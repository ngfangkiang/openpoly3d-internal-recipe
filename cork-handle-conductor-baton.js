// Asset: cork_handle_conductor_baton | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'cork_handle_conductor_baton',
    name: 'Cork Handle Conductor Baton',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'conductor_wand', 'energy_core'],
    sceneTags: ['baton', 'conductor', 'music', 'orchestra', 'cork', 'wand', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'maestro_gold', options: ['classic_birch', 'maestro_gold', 'concert_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.40, min: 0.32, max: 0.50, step: 0.04 },
        handleThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasWristTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Maestro Gold Baton', values: { finish: 'maestro_gold', accentColor: '', shaftLength: 0.40, handleThickness: 1.0, hasWristTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Chamber Birch Baton', values: { finish: 'classic_birch', accentColor: '', shaftLength: 0.32, handleThickness: 0.88, hasWristTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Symphony Grand Baton', values: { finish: 'maestro_gold', accentColor: '', shaftLength: 0.50, handleThickness: 1.18, hasWristTassel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Orchestra Pit Glow', values: { finish: 'concert_ebony', accentColor: '#00E5FF', shaftLength: 0.42, handleThickness: 1.04, hasWristTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Concert Ebony Heavy', values: { finish: 'concert_ebony', accentColor: '#FF9E2C', shaftLength: 0.36, handleThickness: 1.22, hasWristTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orchestra_music_stand', 'grand_concert_podium', 'brass_metronome_prop', 'velvet_baton_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['classic_birch', 'maestro_gold', 'concert_ebony'], 'maestro_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.32, 0.50, 0.40);
    const handleThickness = clamp(options.handleThickness, 0.85, 1.25, 1.0);
    const hasWristTassel = options.hasWristTassel !== undefined ? Boolean(options.hasWristTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, handleThickness, hasWristTassel, nightMode, scale: S });

    const rarityMap = { classic_birch: 'rare', maestro_gold: 'legendary', concert_ebony: 'epic' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        classic_birch: {
            cork: '#CFA274', shaft: '#F2E7D3', metal: '#C2CCD6', core: '#3B424D',
            inlay: '#6E4726', tassel: '#2F6FD6', glow: '#38BDF8'
        },
        maestro_gold: {
            cork: '#C89666', shaft: '#FFF6E5', metal: '#D4A24C', core: '#2C313A',
            inlay: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        concert_ebony: {
            cork: '#B88456', shaft: '#2B303A', metal: '#D8B25C', core: '#1E222A',
            inlay: '#472E1B', tassel: '#7B3FA0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.maestro_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        corkHalfLen: 0.068 * S,
        rCorkMax: 0.025 * handleThickness * S,
        rCorkMid: 0.0205 * handleThickness * S,
        rCorkTop: 0.0142 * handleThickness * S,
        rCorkBot: 0.0175 * handleThickness * S,
        rPommel: 0.0205 * handleThickness * S,
        rShaftBase: 0.0092 * S,
        rShaftTip: 0.0040 * S,
        shaftStartY: 0.108 * S,
        shaftLen: shaftLength * S,
        tipY: (0.108 + shaftLength) * S,
        ferruleY: 0.082 * S,
        lyreSpanZ: 0.036 * handleThickness * S,
        pommelBotY: -0.104 * S
    });

    const matCork = makeMat('mat_baton_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.78, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matShaft = makeMat('mat_baton_shaft', 'primary_surface', {
        color: pal.shaft, roughness: 0.42, metalness: 0.05, clearcoat: 0.28, clearcoatRoughness: 0.22
    });
    const matMetal = makeMat('mat_baton_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_baton_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matInlay = makeMat('mat_baton_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matTassel = makeMat('mat_baton_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_baton_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.maestro_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baton_cork) matByName.mat_baton_cork.color.set(p.cork);
        if (matByName.mat_baton_shaft) matByName.mat_baton_shaft.color.set(p.shaft);
        if (matByName.mat_baton_metal) matByName.mat_baton_metal.color.set(p.metal);
        if (matByName.mat_baton_core) matByName.mat_baton_core.color.set(p.core);
        if (matByName.mat_baton_inlay) matByName.mat_baton_inlay.color.set(p.inlay);
        if (matByName.mat_baton_tassel) matByName.mat_baton_tassel.color.set(p.tassel);
        if (matByName.mat_baton_gem) {
            matByName.mat_baton_gem.color.set(g);
            setDayEmissive(matByName.mat_baton_gem, g, 0.35);
            setNightEmissive(matByName.mat_baton_gem, g, 1.45);
        }
    });

    // 1. Primary Pear-Shaped Cork Handle centered on grip [0, 0, 0]
    const corkGeo = makeLatheProfile([
        [0, -L.corkHalfLen],
        [L.rCorkBot * 0.76, -L.corkHalfLen],
        [L.rCorkBot, -L.corkHalfLen + 0.008 * S],
        [L.rCorkMax * 0.94, -0.042 * S],
        [L.rCorkMax, -0.018 * S],
        [L.rCorkMax * 0.95, 0.004 * S],
        [L.rCorkMid, 0.032 * S],
        [L.rCorkTop * 1.14, 0.054 * S],
        [L.rCorkTop, L.corkHalfLen],
        [0, L.corkHalfLen]
    ], 24);
    const corkMesh = markNamedPart(makeMesh('baton_cork_handle', corkGeo, matCork));
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const bandSpecs = [
        { name: 'baton_cork_band_low', y: -0.043 * S, r: L.rCorkMax * 0.965, h: 0.008 * S },
        { name: 'baton_cork_band_high', y: 0.041 * S, r: L.rCorkMid * 0.92, h: 0.0075 * S }
    ];
    for (const bs of bandSpecs) {
        const bGeo = makeLatheProfile([
            [0, bs.y - bs.h * 0.5],
            [bs.r * 0.92, bs.y - bs.h * 0.5],
            [bs.r, bs.y - bs.h * 0.25],
            [bs.r, bs.y + bs.h * 0.25],
            [bs.r * 0.92, bs.y + bs.h * 0.5],
            [0, bs.y + bs.h * 0.5]
        ], 20);
        animGroup.add(makeMesh(bs.name, bGeo, matInlay));
        bGeo.dispose();
    }

    const padGeo = makeRoundedBox(0.009 * S, 0.034 * S, 0.015 * S, 0.0032 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`baton_cork_grip_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matInlay);
        pad.position.set(sx * (L.rCorkMax * 0.87), -0.008 * S, 0);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // Front Maestro Medallion + 256px Circular Decal & Rear Balance Plate
    const plaquePts = [];
    const plaqueSegs = 12;
    const rPlaque = 0.0145 * S;
    for (let i = 0; i < plaqueSegs; i++) {
        const a = (i / plaqueSegs) * Math.PI * 2;
        plaquePts.push([Math.cos(a) * rPlaque, Math.sin(a) * rPlaque]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.008 * S, 0.002 * S, {
        axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2
    }), 0.12);
    const plaqueMesh = markNamedPart(makeMesh('baton_grip_crest_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, -0.012 * S, L.rCorkMax * 0.86);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_baton_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 118px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('M', w * 0.5, h * 0.53, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
    mountSurfaceDecal('baton_maestro_decal', plaqueMesh, crestMat, [rPlaque * 1.65, rPlaque * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.034 * S, 0.009 * S, 0.003 * S, 2, 2.4), 0.10);
    const backPlate = markNamedPart(makeMesh('baton_grip_back_plate', backPlateGeo, matMetal));
    backPlate.position.set(0, -0.014 * S, -(L.rCorkMax * 0.88));
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    // 2. Brass Ferrule, Musical Lyre Bolster & Tempo Crystal
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.060 * S],
        [L.rCorkTop * 1.08, 0.060 * S],
        [L.rCorkTop * 1.24, 0.068 * S],
        [L.rCorkTop * 1.28, 0.080 * S],
        [L.rCorkTop * 1.12, 0.088 * S],
        [L.rShaftBase * 1.48, 0.098 * S],
        [0, 0.098 * S]
    ], 20), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('baton_ferrule_base', ferruleGeo, matMetal));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const lyreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.lyreSpanZ, 0.004 * S],
        [-L.lyreSpanZ * 0.72, -0.012 * S],
        [0, -0.016 * S],
        [L.lyreSpanZ * 0.72, -0.012 * S],
        [L.lyreSpanZ, 0.004 * S],
        [L.lyreSpanZ * 0.82, 0.016 * S],
        [L.lyreSpanZ * 0.34, 0.009 * S],
        [0, 0.018 * S],
        [-L.lyreSpanZ * 0.34, 0.009 * S],
        [-L.lyreSpanZ * 0.82, 0.016 * S]
    ], L.rCorkTop * 1.48, 0.0032 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const lyreMesh = markNamedPart(makeMesh('baton_ferrule_lyre_guard', lyreGeo, matMetal));
    lyreMesh.position.set(0, L.ferruleY, 0);
    animGroup.add(lyreMesh);
    lyreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
    const rivetPos = [
        [L.rCorkTop * 1.22, 0.075 * S, 0, 'l'],
        [-L.rCorkTop * 1.22, 0.075 * S, 0, 'r'],
        [0, 0.075 * S, -(L.rCorkTop * 1.22), 'b'],
        [0, 0.088 * S, -(L.lyreSpanZ * 0.76), 'wing_b']
    ];
    for (const [rx, ry, rz, tag] of rivetPos) {
        const riv = makeMesh(`ferrule_rivet_${tag}`, rivetGeo, matCore);
        riv.position.set(rx, ry, rz);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const colletGeo = makeLatheProfile([
        [0, 0.094 * S],
        [L.rShaftBase * 1.42, 0.094 * S],
        [L.rShaftBase * 1.32, 0.106 * S],
        [L.rShaftBase * 1.18, 0.118 * S],
        [0, 0.118 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('baton_ferrule_collet', colletGeo, matCore)));
    colletGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(0.0085 * S, 0.0028 * S, 6, 12);
    const tempoBezel = makeMesh('baton_tempo_bezel', bezelGeo, matCore);
    tempoBezel.position.set(0, L.ferruleY + 0.002 * S, L.rCorkTop * 1.14);
    animGroup.add(tempoBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleY + 0.002 * S, L.rCorkTop * 1.18], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0074 * S, 0)));
    corePivot.add(makeMesh('baton_tempo_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 3. Counterweight Pommel
    const pomCollarGeo = makeLatheProfile([
        [0, -0.062 * S],
        [L.rCorkBot * 1.06, -0.062 * S],
        [L.rCorkBot * 1.10, -0.068 * S],
        [L.rCorkBot * 1.04, -0.074 * S],
        [0, -0.074 * S]
    ], 18);
    animGroup.add(makeMesh('baton_pommel_collar', pomCollarGeo, matCore));
    pomCollarGeo.dispose();

    const pomCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.070 * S],
        [L.rCorkBot * 1.06, -0.070 * S],
        [L.rPommel, -0.082 * S],
        [L.rPommel * 0.94, -0.094 * S],
        [L.rPommel * 0.56, -0.102 * S],
        [0, L.pommelBotY]
    ], 20), 0.12);
    animGroup.add(markNamedPart(makeMesh('baton_pommel_cap', pomCapGeo, matMetal)));
    pomCapGeo.dispose();

    const studGeo = makeRoundedBox(0.006 * S, 0.009 * S, 0.009 * S, 0.002 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const stud = makeMesh(`baton_pommel_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matCore);
        stud.position.set(sx * (L.rPommel * 0.92), -0.085 * S, 0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 4. Tapered Conductor Shaft, Harmonic Measure Rings & Luminescent Tip
    const shaftEndY = L.tipY - 0.014 * S;
    const shaftGeo = makeLatheProfile([
        [0, L.shaftStartY],
        [L.rShaftBase, L.shaftStartY],
        [L.rShaftBase * 0.84, L.shaftStartY + L.shaftLen * 0.25],
        [L.rShaftBase * 0.66, L.shaftStartY + L.shaftLen * 0.55],
        [L.rShaftBase * 0.50, L.shaftStartY + L.shaftLen * 0.82],
        [L.rShaftTip, shaftEndY],
        [0, shaftEndY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('baton_shaft_main', shaftGeo, matShaft)));
    shaftGeo.dispose();

    const ringFracs = [0.11, 0.19, 0.27];
    for (let i = 0; i < ringFracs.length; i++) {
        const f = ringFracs[i];
        const ry = L.shaftStartY + L.shaftLen * f;
        const rLocal = L.rShaftBase * (1 - f * 0.56) + 0.0016 * S;
        const rGeo = makeLatheProfile([
            [0, ry - 0.003 * S],
            [rLocal, ry - 0.0025 * S],
            [rLocal, ry + 0.0025 * S],
            [0, ry + 0.003 * S]
        ], 14);
        animGroup.add(makeMesh(`baton_shaft_band_${i + 1}`, rGeo, matMetal));
        rGeo.dispose();
    }

    const tipSleeveGeo = makeLatheProfile([
        [0, L.tipY - 0.022 * S],
        [L.rShaftTip * 1.18, L.tipY - 0.022 * S],
        [L.rShaftTip * 1.12, L.tipY - 0.009 * S],
        [0, L.tipY - 0.009 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('baton_tip_ferrule', tipSleeveGeo, matMetal)));
    tipSleeveGeo.dispose();

    const tipBeadGeo = makeLatheProfile([
        [0, L.tipY - 0.011 * S],
        [L.rShaftTip * 1.20, L.tipY - 0.009 * S],
        [L.rShaftTip * 1.42, L.tipY - 0.003 * S],
        [L.rShaftTip * 1.10, L.tipY + 0.002 * S],
        [0, L.tipY + 0.004 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('baton_tip_bead', tipBeadGeo, matGem, false)));
    tipBeadGeo.dispose();

    // 5. Optional Skinned Silk Wrist Tassel
    if (hasWristTassel) {
        const bailGeo = new THREE.TorusGeometry(0.0105 * S, 0.0030 * S, 6, 12);
        const bailMesh = makeMesh('baton_pommel_bail', bailGeo, matMetal);
        bailMesh.position.set(0, L.pommelBotY - 0.004 * S, 0);
        animGroup.add(bailMesh);
        bailGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, L.pommelBotY - 0.012 * S],
            [0.0068 * S, L.pommelBotY - 0.014 * S],
            [0.0074 * S, L.pommelBotY - 0.018 * S],
            [0.0052 * S, L.pommelBotY - 0.022 * S],
            [0, L.pommelBotY - 0.023 * S]
        ], 12);
        animGroup.add(makeMesh('baton_tassel_knot', knotGeo, matMetal));
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.pommelBotY - 0.020 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('baton_wrist_tassel', [
            [0, 0, 0],
            [0.005 * S, -0.055 * S, -0.008 * S],
            [0.009 * S, -0.115 * S, -0.012 * S]
        ], [0.0085 * S, 0.0135 * S, 0.005 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY + 0.004 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_baton_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}