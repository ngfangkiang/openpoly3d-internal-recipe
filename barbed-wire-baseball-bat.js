// Asset: barbed_wire_baseball_bat | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi survival melee weapon with lathe bat silhouette, wrapped grip, riveted bands, multi-strand barbed wire & railroad spikes.

export const meta = {
    id: 'barbed_wire_baseball_bat',
    name: 'Barbed Wire Baseball Bat',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'blunt_impact'],
    sceneTags: ['weapon', 'bat', 'baseball_bat', 'barbed_wire', 'survival', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hickory', options: ['hickory', 'charred', 'aluminum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        batLength: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.14, step: 0.06 },
        wireDensity: { type: 'select', group: 'structure', default: 'standard', options: ['light', 'standard', 'heavy'] },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wasteland Slugger', values: { woodFinish: 'hickory', accentColor: '', batLength: 0.96, wireDensity: 'standard', hasSpikes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Bat', values: { woodFinish: 'hickory', accentColor: '#D4A24C', batLength: 0.78, wireDensity: 'light', hasSpikes: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Trench Breaker', values: { woodFinish: 'charred', accentColor: '#FF5A36', batLength: 1.14, wireDensity: 'heavy', hasSpikes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Night Slugger', values: { woodFinish: 'charred', accentColor: '#FF6B2C', batLength: 1.02, wireDensity: 'heavy', hasSpikes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pro Alloy Bat', values: { woodFinish: 'aluminum', accentColor: '#2F6FD6', batLength: 0.90, wireDensity: 'standard', hasSpikes: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wasteland_scavenger_survivor', 'scrap_metal_buckler', 'rusty_crowbar_melee', 'survival_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, smooth01, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, inferEquipmentRoleProfile,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hickory', 'charred', 'aluminum'], 'hickory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const batLength = clamp(options.batLength, 0.78, 1.14, 0.96);
    const wireDensity = pick(options.wireDensity, ['light', 'standard', 'heavy'], 'standard');
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, batLength, wireDensity, hasSpikes, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasSpikes ? 'epic' : 'rare' });

    const PALETTES = {
        hickory: { body: '#A87644', grip: '#3A3F48', wire: '#444B55', steel: '#BCC6D2', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF8A2C' },
        charred: { body: '#4D3D35', grip: '#2D3138', wire: '#383E46', steel: '#A6B2BE', brass: '#C48E40', leather: '#472D1B', glow: '#FF6B2C' },
        aluminum: { body: '#B8C4D0', grip: '#2B3A52', wire: '#48505B', steel: '#D2DCE6', brass: '#D8AD54', leather: '#3C322C', glow: '#2F81F7' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hickory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wireCfg = {
        light: { turnsA: 3.5, turnsB: 2.5, barbCount: 8, hasCrownWrap: false },
        standard: { turnsA: 5.2, turnsB: 3.8, barbCount: 14, hasCrownWrap: true },
        heavy: { turnsA: 7.0, turnsB: 5.2, barbCount: 20, hasCrownWrap: true }
    }[wireDensity];

    const L = strictLayout({
        S,
        yBottom: -0.22 * S,
        yTop: (batLength - 0.22) * S,
        rKnob: 0.044 * S,
        rGrip: 0.023 * S,
        rCollar: 0.036 * S,
        rBarrel: 0.062 * S,
        gripY0: -0.155 * S,
        gripY1: 0.135 * S,
        collarY: 0.165 * S,
        bandLowY: (batLength - 0.22) * 0.50 * S,
        bandHighY: (batLength - 0.22) * 0.84 * S,
        wireY0: (batLength - 0.22) * 0.52 * S,
        wireY1: (batLength - 0.22) * 0.92 * S,
        rWire: 0.0055 * S
    });

    const evalBatRadius = (y) => {
        if (y <= L.yBottom + 0.042 * S) {
            const t = clamp((y - L.yBottom) / (0.042 * S), 0, 1, 0);
            return L.rKnob * (0.76 + 0.24 * Math.sin(t * Math.PI));
        }
        if (y <= L.gripY0 + 0.02 * S) {
            const t = smooth01((y - (L.yBottom + 0.042 * S)) / (0.043 * S));
            return L.rKnob * (1 - t) + L.rGrip * t;
        }
        if (y <= L.collarY) {
            const t = clamp((y - L.gripY0) / (L.collarY - L.gripY0), 0, 1, 0);
            return L.rGrip + 0.0045 * S * t;
        }
        if (y <= L.yTop - 0.065 * S) {
            const t = smooth01((y - L.collarY) / (L.yTop - 0.065 * S - L.collarY));
            return (L.rGrip + 0.0045 * S) + (L.rBarrel - (L.rGrip + 0.0045 * S)) * Math.pow(t, 0.78);
        }
        const t = clamp((y - (L.yTop - 0.065 * S)) / (0.065 * S), 0, 1, 1);
        return L.rBarrel * Math.cos(t * Math.PI * 0.44);
    };

    const isAlloy = woodFinish === 'aluminum';
    const matBody = makeMat('mat_bat_body', isAlloy ? 'metal_hardware' : 'wood_natural', {
        color: pal.body,
        roughness: isAlloy ? 0.28 : 0.74,
        metalness: isAlloy ? 0.54 : 0.04,
        hdrMetalness: isAlloy ? 0.88 : 0.04,
        microKind: isAlloy ? 'metal' : 'wood',
        weathering: 'subtle'
    });
    const matGrip = makeMat('mat_bat_grip', 'cloth_accent', { color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matWire = makeMat('mat_bat_wire', 'metal_hardware', { color: pal.wire, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle' });
    const matSteel = makeMat('mat_bat_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_bat_brass', 'secondary_trim', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matLeather = makeMat('mat_bat_leather', 'secondary_trim', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matAccent = makeMat('mat_bat_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hickory;
        const g = rHex(applied.accentColor, p.glow);
        const alloy = applied.woodFinish === 'aluminum';
        if (matByName.mat_bat_body) {
            matByName.mat_bat_body.color.set(p.body);
            setBasePbr(matByName.mat_bat_body, { roughness: alloy ? 0.28 : 0.74, metalness: alloy ? 0.54 : 0.04, hdrMetalness: alloy ? 0.88 : 0.04 });
        }
        if (matByName.mat_bat_grip) matByName.mat_bat_grip.color.set(p.grip);
        if (matByName.mat_bat_wire) matByName.mat_bat_wire.color.set(p.wire);
        if (matByName.mat_bat_steel) matByName.mat_bat_steel.color.set(p.steel);
        if (matByName.mat_bat_brass) matByName.mat_bat_brass.color.set(p.brass);
        if (matByName.mat_bat_accent) {
            matByName.mat_bat_accent.color.set(g);
            setDayEmissive(matByName.mat_bat_accent, g, 0.18);
            setNightEmissive(matByName.mat_bat_accent, g, 1.45);
        }
    });

    const batPairs = [[0, L.yBottom]];
    const profileSteps = 22;
    for (let i = 0; i <= profileSteps; i++) {
        const y = L.yBottom + (L.yTop - L.yBottom) * (i / profileSteps);
        batPairs.push([Math.max(0.004 * S, evalBatRadius(y)), y]);
    }
    batPairs.push([L.rBarrel * 0.42, L.yTop - 0.008 * S], [0, L.yTop - 0.015 * S]);
    const batBodyGeo = makeLatheProfile(batPairs, 18);
    const batBody = markNamedPart(makeMesh('bat_body', batBodyGeo, matBody));
    animGroup.add(batBody);
    batBodyGeo.dispose();

    const knobCapGeo = makeLatheProfile([
        [0, L.yBottom - 0.012 * S],
        [L.rKnob * 0.86, L.yBottom - 0.006 * S],
        [L.rKnob * 1.07, L.yBottom + 0.012 * S],
        [L.rKnob * 1.05, L.yBottom + 0.032 * S],
        [L.rKnob * 0.72, L.yBottom + 0.042 * S],
        [0, L.yBottom + 0.042 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bat_knob_cap', knobCapGeo, matBrass)));
    knobCapGeo.dispose();

    const tipPlateGeo = makeLatheProfile([
        [0, L.yTop - 0.016 * S],
        [L.rBarrel * 0.48, L.yTop - 0.014 * S],
        [L.rBarrel * 0.54, L.yTop - 0.002 * S],
        [L.rBarrel * 0.34, L.yTop + 0.004 * S],
        [0, L.yTop + 0.006 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('bat_tip_cup_plate', tipPlateGeo, matWire)));
    tipPlateGeo.dispose();

    const gripWrapAGeo = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.0025 * S, L.gripY0, L.gripY1, {
        turns: 6.5, samples: 44, thickness: 0.0045 * S, width: 0.022 * S, embed: 0.001 * S, startDeg: 0, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('bat_grip_wrap_a', gripWrapAGeo, matGrip)));
    gripWrapAGeo.dispose();

    const gripWrapBGeo = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.0048 * S, L.gripY0 + 0.015 * S, L.gripY1 - 0.012 * S, {
        turns: -3.2, samples: 36, thickness: 0.0038 * S, width: 0.014 * S, embed: 0.0008 * S, startDeg: 90, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('bat_grip_wrap_b', gripWrapBGeo, matLeather)));
    gripWrapBGeo.dispose();

    const rAtCollar = evalBatRadius(L.collarY);
    const collarGeo = makeLatheProfile([
        [0, L.collarY - 0.026 * S],
        [rAtCollar + 0.007 * S, L.collarY - 0.024 * S],
        [L.rCollar + 0.006 * S, L.collarY - 0.006 * S],
        [L.rCollar + 0.008 * S, L.collarY + 0.008 * S],
        [rAtCollar + 0.009 * S, L.collarY + 0.024 * S],
        [0, L.collarY + 0.026 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bat_choke_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const riv = makeMesh(`bat_collar_rivet_${i}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(ang) * (L.rCollar + 0.006 * S), L.collarY + 0.001 * S, Math.sin(ang) * (L.rCollar + 0.006 * S));
        animGroup.add(riv);
    }

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0078 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const stud = makeMesh(`bat_ember_stud_${i}`, studGeo, matAccent, false);
        stud.position.set(Math.cos(ang) * (L.rCollar + 0.0075 * S), L.collarY + 0.002 * S, Math.sin(ang) * (L.rCollar + 0.0075 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    const bandYs = [L.bandLowY, L.bandHighY];
    for (const [bIdx, by] of bandYs.entries()) {
        const rBand = evalBatRadius(by);
        const bandGeo = makeLatheProfile([
            [0, by - 0.022 * S],
            [rBand + 0.007 * S, by - 0.020 * S],
            [rBand + 0.011 * S, by - 0.011 * S],
            [rBand + 0.011 * S, by + 0.011 * S],
            [rBand + 0.007 * S, by + 0.020 * S],
            [0, by + 0.022 * S]
        ], 18);
        animGroup.add(markNamedPart(makeMesh(`bat_barrel_band_${bIdx}`, bandGeo, matWire)));
        bandGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + bIdx * 0.42;
            const bolt = makeMesh(`bat_band_${bIdx}_bolt_${i}`, rivetGeo, matBrass);
            bolt.position.set(Math.cos(ang) * (rBand + 0.011 * S), by, Math.sin(ang) * (rBand + 0.011 * S));
            animGroup.add(bolt);
        }
    }

    const brandMat = makeCanvasDecal('mat_bat_brand', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#261C15';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.42, h * 0.36, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F6EAD4';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SLUGGER', w * 0.5, h * 0.44, w * 0.72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('NO. 99', w * 0.5, h * 0.66, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.08 });
    const bodyMidY = (L.yBottom + L.yTop) * 0.5;
    const decalY = (L.collarY + L.bandLowY) * 0.5;
    mountSurfaceDecal('bat_slugger_stamp', batBody, brandMat, [0.056 * S, 0.088 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, decalY - bodyMidY], conformToSurface: 'auto', parent: animGroup
    });

    const wireAGeo = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.0075 * S, L.wireY0, L.wireY1, {
        turns: wireCfg.turnsA, samples: 72, thickness: L.rWire * 2, width: L.rWire * 2, embed: 0.0005 * S, startDeg: 15, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('bat_wire_strand_main', wireAGeo, matWire)));
    wireAGeo.dispose();

    const wireBGeo = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.0115 * S, L.wireY0 + 0.02 * S, L.wireY1 - 0.018 * S, {
        turns: -wireCfg.turnsB, samples: 64, thickness: L.rWire * 1.75, width: L.rWire * 1.75, embed: 0.0005 * S, startDeg: 145, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('bat_wire_strand_cross', wireBGeo, matWire)));
    wireBGeo.dispose();

    if (wireCfg.hasCrownWrap) {
        const crownGeo = wrapRibbonOnSurface((y) => evalBatRadius(y) + 0.013 * S, L.bandHighY - 0.015 * S, L.wireY1 + 0.015 * S, {
            turns: 2.2, samples: 36, thickness: L.rWire * 1.65, width: L.rWire * 1.65, embed: 0.0005 * S, startDeg: 65, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('bat_wire_strand_crown', crownGeo, matSteel)));
        crownGeo.dispose();
    }

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.003 * S], [0, -0.0075 * S], [0.024 * S, -0.003 * S],
        [0.029 * S, 0], [0.024 * S, 0.003 * S], [0, 0.0075 * S],
        [-0.024 * S, 0.003 * S], [-0.029 * S, 0]
    ], 0.007 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.0015 * S, bevelSegments: 1 }), 0.16);
    const knotGeo = makeRoundedBox(0.015 * S, 0.013 * S, 0.015 * S, 0.004 * S, 2, 2.3);

    for (let i = 0; i < wireCfg.barbCount; i++) {
        const u = (i + 0.5) / wireCfg.barbCount;
        const y = L.wireY0 + (L.wireY1 - L.wireY0) * u;
        const ang = (15 * Math.PI / 180) + u * wireCfg.turnsA * Math.PI * 2;
        const rSurf = evalBatRadius(y) + 0.009 * S;
        const bx = Math.cos(ang) * rSurf;
        const bz = Math.sin(ang) * rSurf;

        const knot = makeMesh(`bat_barb_knot_${i}`, knotGeo, matWire);
        knot.position.set(bx, y, bz);
        knot.rotation.set((rand() - 0.5) * 0.4, -ang, (rand() - 0.5) * 0.4);
        animGroup.add(knot);

        const barb = makeMesh(`bat_barb_point_${i}`, barbGeo, matSteel);
        barb.position.set(Math.cos(ang) * (rSurf + 0.004 * S), y, Math.sin(ang) * (rSurf + 0.004 * S));
        barb.rotation.set(0.55 + (i % 2 === 0 ? 0.35 : -0.35), -ang + Math.PI * 0.5, (rand() - 0.5) * 0.35);
        animGroup.add(barb);
    }
    barbGeo.dispose();
    knotGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const isTop = i >= 2;
        const sy = isTop ? L.wireY1 - 0.01 * S : L.wireY0 + 0.01 * S;
        const ang = (i % 2) * Math.PI + (isTop ? 0.65 : 0.15);
        const rIn = evalBatRadius(sy) - 0.009 * S;
        const rOut = evalBatRadius(sy) + 0.014 * S;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const stapleGeo = makeTaperedTube([
            [ca * rIn, sy - 0.011 * S, sa * rIn],
            [ca * rOut, sy - 0.009 * S, sa * rOut],
            [ca * rOut, sy + 0.009 * S, sa * rOut],
            [ca * rIn, sy + 0.011 * S, sa * rIn]
        ], 0.0042 * S, 10, 6);
        animGroup.add(makeMesh(`bat_wire_staple_${i}`, stapleGeo, matSteel));
        stapleGeo.dispose();
    }

    if (hasSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.095 * S, -0.014 * S], [-0.072 * S, -0.014 * S], [-0.068 * S, -0.008 * S],
            [0.062 * S, -0.007 * S], [0.098 * S, 0], [0.062 * S, 0.007 * S],
            [-0.068 * S, 0.008 * S], [-0.072 * S, 0.014 * S], [-0.095 * S, 0.014 * S]
        ], 0.014 * S, 0.0028 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.16);
        const spikeSpecs = [
            { y: L.bandLowY + 0.085 * S, yaw: 0.28, pitch: 0.08 },
            { y: L.bandLowY + 0.165 * S, yaw: 1.92, pitch: -0.09 },
            { y: L.bandHighY - 0.045 * S, yaw: 0.96, pitch: 0.06 }
        ];
        for (const [idx, sp] of spikeSpecs.entries()) {
            const spike = markNamedPart(makeMesh(`bat_railroad_spike_${idx}`, spikeGeo, matSteel));
            spike.position.set(0, sp.y, 0);
            spike.rotation.set(sp.pitch, sp.yaw, 0);
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        const plateY = (L.bandLowY + L.bandHighY) * 0.5;
        const rPlate = evalBatRadius(plateY);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.058 * S, 0.005 * S, 2, 2.4), 0.12);
        const impactPlate = markNamedPart(makeMesh('bat_impact_plate', plateGeo, matWire));
        impactPlate.position.set(rPlate + 0.004 * S, plateY, 0);
        animGroup.add(impactPlate);
        plateGeo.dispose();

        for (const dy of [-0.036 * S, 0.036 * S]) {
            const pr = makeMesh(`bat_plate_rivet_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
            pr.position.set(rPlate + 0.014 * S, plateY + dy, 0);
            animGroup.add(pr);
        }
    }
    rivetGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
    const pommelRing = makeMesh('bat_pommel_ring', ringGeo, matWire);
    pommelRing.position.set(0, L.yBottom - 0.018 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.yBottom - 0.024 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('bat_wrist_lanyard', [
        [0, 0, 0], [0.009 * S, -0.062 * S, -0.008 * S], [0.004 * S, -0.128 * S, -0.012 * S]
    ], [0.012 * S, 0.016 * S, 0.009 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.32
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.092 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.yTop + 0.008 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bat_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}