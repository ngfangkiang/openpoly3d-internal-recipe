// Asset: brass_gear | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (Z-axis)
export const meta = {
    id: 'brass_gear',
    name: 'Brass Gear',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'any', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'modular_gear', 'pipe_ports'],
    sceneTags: ['gear', 'brass', 'cogwheel', 'steampunk', 'clockwork', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'burnished_brass', options: ['burnished_brass', 'verdigris_bronze', 'imperial_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 20, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasInnerEscapement: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Burnished Brass Gear', values: { colorway: 'burnished_brass', accentColor: '', teethCount: 14, spokeCount: 6, hasInnerEscapement: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 10-Tooth Pinion', values: { colorway: 'imperial_copper', accentColor: '', teethCount: 10, spokeCount: 4, hasInnerEscapement: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 20-Tooth Flywheel', values: { colorway: 'verdigris_bronze', accentColor: '', teethCount: 20, spokeCount: 8, hasInnerEscapement: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aether Night Drive', values: { colorway: 'burnished_brass', accentColor: '#FF9E2C', teethCount: 16, spokeCount: 6, hasInnerEscapement: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open 5-Spoke Verdigris', values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', teethCount: 12, spokeCount: 5, hasInnerEscapement: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['brass_steam_valve', 'clockwork_pinion_shaft', 'steampunk_pressure_boiler', 'flanged_copper_pipe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['burnished_brass', 'verdigris_bronze', 'imperial_copper'], 'burnished_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 20, 14);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasInnerEscapement = options.hasInnerEscapement !== undefined ? Boolean(options.hasInnerEscapement) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasInnerEscapement, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        burnished_brass: { brass: '#D4A24C', trim: '#E5BE70', iron: '#3A414A', steel: '#B8C4D0', rubber: '#262A30', glow: '#FF9E2C' },
        verdigris_bronze: { brass: '#8E7B52', trim: '#5B8F7B', iron: '#343D44', steel: '#A8B6C0', rubber: '#23282D', glow: '#00E5FF' },
        imperial_copper: { brass: '#C47348', trim: '#DDA06B', iron: '#38343A', steel: '#C2CBD4', rubber: '#282428', glow: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.burnished_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rOuterBase = (0.58 + (teethCount - 10) * 0.022) * S;
    const L = strictLayout({
        S,
        teethCount,
        spokeCount,
        hasInnerEscapement,
        rOuter: rOuterBase,
        rRoot: rOuterBase * 0.84,
        rRimInner: rOuterBase * 0.67,
        rTrimMid: rOuterBase * 0.755,
        rHubOuter: rOuterBase * 0.28,
        rHubFlange: rOuterBase * 0.34,
        rBore: rOuterBase * 0.13,
        rimDepth: 0.18 * S,
        webDepth: 0.088 * S,
        hubDepth: 0.28 * S,
        axleLen: 0.42 * S,
        rEscInner: rOuterBase * 0.262,
        rEscOuter: rOuterBase * 0.56,
        escZ: 0.074 * S,
        escDepth: 0.022 * S
    });

    const matBrass = makeMat('mat_gear_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_z', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_gear_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
        aoAxis: 'radial_z', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_gear_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', aoAxis: 'radial_z', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_gear_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_gear_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber', aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_gear_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gear_brass) matByName.mat_gear_brass.color.set(p.brass);
        if (matByName.mat_gear_trim) matByName.mat_gear_trim.color.set(p.trim);
        if (matByName.mat_gear_iron) matByName.mat_gear_iron.color.set(p.iron);
        if (matByName.mat_gear_steel) matByName.mat_gear_steel.color.set(p.steel);
        if (matByName.mat_gear_rubber) matByName.mat_gear_rubber.color.set(p.rubber);
        if (matByName.mat_gear_glow) {
            matByName.mat_gear_glow.color.set(g);
            setDayEmissive(matByName.mat_gear_glow, g, 0.28);
            setNightEmissive(matByName.mat_gear_glow, g, 1.50);
        }
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerHolePts = [];
    const holeSegs = 32;
    for (let i = 0; i < holeSegs; i++) {
        const a = (i / holeSegs) * Math.PI * 2;
        innerHolePts.push([Math.cos(a) * L.rRimInner, Math.sin(a) * L.rRimInner]);
    }
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rOuter, L.rRoot, 0.47),
        L.rimDepth, 0.015 * S,
        { axis: 'z', bevelSegments: 2, holes: [innerHolePts] }
    ));
    gearPivot.add(markNamedPart(makeMesh('gear_outer_tooth_ring', cogGeo, matBrass)));
    cogGeo.dispose();

    const rimTrimGeo = new THREE.TorusGeometry(L.rTrimMid, 0.016 * S, 8, 32);
    for (const sgn of [-1, 1]) {
        const trimMesh = markNamedPart(makeMesh(`gear_rim_trim_${sgn > 0 ? 'front' : 'rear'}`, rimTrimGeo, matTrim));
        trimMesh.position.set(0, 0, sgn * (L.rimDepth * 0.5 + 0.008 * S));
        gearPivot.add(trimMesh);
    }
    rimTrimGeo.dispose();

    const hubProfile = [
        [0, -L.hubDepth * 0.5],
        [L.rHubOuter * 0.90, -L.hubDepth * 0.5],
        [L.rHubOuter, -L.hubDepth * 0.42],
        [L.rHubOuter, L.hubDepth * 0.42],
        [L.rHubOuter * 0.90, L.hubDepth * 0.5],
        [0, L.hubDepth * 0.5]
    ];
    const hubGeo = makeLatheProfile(hubProfile, 24);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('gear_center_hub', hubGeo, matIron)));
    hubGeo.dispose();

    const flangeProfile = [
        [L.rBore * 0.92, -0.022 * S],
        [L.rHubFlange, -0.022 * S],
        [L.rHubFlange, 0.012 * S],
        [L.rHubFlange * 0.92, 0.022 * S],
        [L.rBore * 0.92, 0.022 * S]
    ];
    const hubFlangeGeo = makeLatheProfile(flangeProfile, 20);
    hubFlangeGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`gear_hub_flange_${sgn > 0 ? 'front' : 'rear'}`, hubFlangeGeo, matBrass));
        flange.position.set(0, 0, sgn * (L.hubDepth * 0.5 - 0.006 * S));
        gearPivot.add(flange);
    }
    hubFlangeGeo.dispose();

    const damperGeo = new THREE.TorusGeometry(L.rHubOuter + 0.012 * S, 0.022 * S, 8, 24);
    gearPivot.add(markNamedPart(makeMesh('gear_rubber_damper_ring', damperGeo, matRubber)));
    damperGeo.dispose();

    const axleProfile = [
        [0, -L.axleLen * 0.5],
        [L.rBore * 0.88, -L.axleLen * 0.5],
        [L.rBore, -L.axleLen * 0.45],
        [L.rBore, L.axleLen * 0.45],
        [L.rBore * 0.88, L.axleLen * 0.5],
        [0, L.axleLen * 0.5]
    ];
    const axleGeo = makeLatheProfile(axleProfile, 18);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleMesh = markNamedPart(makeMesh('gear_drive_axle', axleGeo, matSteel));
    gearPivot.add(axleMesh);
    axleGeo.dispose();

    const keyGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.075 * S, 0.005 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const keyMesh = makeMesh(`gear_axle_key_${sgn > 0 ? 'front' : 'rear'}`, keyGeo, matBrass);
        keyMesh.position.set(0, L.rBore * 0.88, sgn * (L.axleLen * 0.36));
        gearPivot.add(keyMesh);
    }
    keyGeo.dispose();

    const matMedallion = makeCanvasDecal('mat_gear_medallion', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2418';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5BE70';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.5, w * 0.54);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    const decalDiam = L.rBore * 1.56;
    mountSurfaceDecal('gear_medallion_front', axleMesh, matMedallion, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gearPivot
    });
    mountSurfaceDecal('gear_medallion_rear', axleMesh, matMedallion, [decalDiam, decalDiam], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: gearPivot
    });

    const spokeSpan = (L.rRimInner - L.rHubOuter) + 0.045 * S;
    const spokeMidR = (L.rHubOuter + L.rRimInner) * 0.5;
    const spokeW = clamp(0.115 * S * (6 / L.spokeCount), 0.068 * S, 0.125 * S, 0.095 * S);
    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(spokeW, spokeSpan, L.webDepth, 0.014 * S, 2, 2.4, 0.84));
    const ribGeo = makeRoundedBox(spokeW * 0.34, spokeSpan * 0.82, L.webDepth + 0.018 * S, 0.008 * S, 1, 2.5);
    const rimBoltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 6);
    rimBoltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);

        const spoke = makeMesh(`gear_spoke_${i + 1}`, spokeGeo, matBrass);
        spoke.position.set(cx * spokeMidR, sy * spokeMidR, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(spoke);

        const rib = makeMesh(`gear_spoke_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(cx * spokeMidR, sy * spokeMidR, 0);
        rib.rotation.z = ang - Math.PI * 0.5;
        gearPivot.add(rib);

        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`gear_rim_bolt_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, rimBoltGeo, matSteel);
            bolt.position.set(cx * L.rTrimMid, sy * L.rTrimMid, sgn * (L.rimDepth * 0.5 + 0.002 * S));
            if (sgn < 0) bolt.rotation.y = Math.PI;
            gearPivot.add(bolt);
        }
    }
    spokeGeo.dispose();
    ribGeo.dispose();
    rimBoltGeo.dispose();

    const hubBoltGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.013 * S, 0.020 * S], [0, 0.020 * S]], 6);
    hubBoltGeo.rotateX(Math.PI * 0.5);
    const hubBoltCount = 4;
    const rHubBolt = L.rHubOuter * 0.72;
    for (let i = 0; i < hubBoltCount; i++) {
        const a = (i / hubBoltCount) * Math.PI * 2 + Math.PI * 0.25;
        for (const sgn of [-1, 1]) {
            const hb = makeMesh(`gear_hub_bolt_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, hubBoltGeo, matSteel);
            hb.position.set(Math.cos(a) * rHubBolt, Math.sin(a) * rHubBolt, sgn * (L.hubDepth * 0.5 + 0.012 * S));
            if (sgn < 0) hb.rotation.y = Math.PI;
            gearPivot.add(hb);
        }
    }
    hubBoltGeo.dispose();

    const lubeCupGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.032 * S], [0.028 * S, 0.044 * S], [0.024 * S, 0.068 * S], [0, 0.068 * S]], 10);
    const lubeCup = markNamedPart(makeMesh('gear_lube_oiler', lubeCupGeo, matTrim));
    lubeCup.position.set(0, L.rHubOuter - 0.014 * S, L.hubDepth * 0.24);
    lubeCup.rotation.z = -0.35;
    gearPivot.add(lubeCup);
    lubeCupGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const pip = makeMesh(`gear_status_jewel_${sgn > 0 ? 'front' : 'rear'}`, pipGeo, matGlow, false);
        pip.position.set(0, L.rHubFlange * 0.80, sgn * (L.hubDepth * 0.5 + 0.016 * S));
        gearPivot.add(pip);
    }
    pipGeo.dispose();

    if (L.hasInnerEscapement) {
        const escPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const escHolePts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            escHolePts.push([Math.cos(a) * L.rEscInner, Math.sin(a) * L.rEscInner]);
        }
        const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(12, L.rEscOuter, L.rEscOuter * 0.86, 0.42),
            L.escDepth, 0.006 * S,
            { axis: 'z', bevelSegments: 1, holes: [escHolePts] }
        ));
        for (const sgn of [-1, 1]) {
            const escRing = markNamedPart(makeMesh(`gear_escapement_ring_${sgn > 0 ? 'front' : 'rear'}`, escGeo, matTrim));
            escRing.position.set(0, 0, sgn * L.escZ);
            escPivot.add(escRing);
        }
        escGeo.dispose();

        const weightGeo = makeRoundedBox(0.075 * S, 0.042 * S, 0.026 * S, 0.008 * S, 1, 2.4);
        const rWeight = (L.rEscInner + L.rEscOuter * 0.84) * 0.52;
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const wMesh = makeMesh(`gear_escapement_weight_${i + 1}`, weightGeo, matSteel);
            wMesh.position.set(Math.cos(a) * rWeight, Math.sin(a) * rWeight, L.escZ + 0.012 * S);
            wMesh.rotation.z = a + Math.PI * 0.5;
            escPivot.add(wMesh);
        }
        weightGeo.dispose();

        const escGlowGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + Math.PI * 0.25;
            const eg = makeMesh(`gear_escapement_glow_${i + 1}`, escGlowGeo, matGlow, false);
            eg.position.set(Math.cos(a) * rWeight, Math.sin(a) * rWeight, L.escZ + 0.014 * S);
            escPivot.add(eg);
        }
        escGlowGeo.dispose();
    }

    addSocket('port_a', animGroup, [0, 0, -L.axleLen * 0.5], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, 0, L.axleLen * 0.5], [0, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(gearPivot, { name: 'col_brass_gear_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_brass_gear_axle', type: 'capsule', parentNode: animGroup,
        center: [0, 0, 0], radius: L.rHubOuter, height: L.axleLen, axis: 'z', layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}