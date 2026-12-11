// Asset: hanging_chain_pulley | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial geared chain hoist pulley with Z-axis grooved sheave, interlocking load/slack chains,
// optional side hand-chain drive, forged swivel hooks, pressure/load decals, and night beacon.

export const meta = {
    id: 'hanging_chain_pulley',
    name: 'Hanging Chain Pulley',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hoist_hook', 'overhead_rigging'],
    sceneTags: ['pulley', 'hoist', 'chain', 'factory', 'warehouse', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_yellow', options: ['safety_yellow', 'foundry_iron', 'maritime_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chainDrop: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasHandChainGuide: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Yellow Chain Hoist', values: { colorway: 'safety_yellow', accentColor: '', chainDrop: 1.0, spokeCount: 6, hasHandChainGuide: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Iron Snatch Block', values: { colorway: 'foundry_iron', accentColor: '', chainDrop: 0.75, spokeCount: 4, hasHandChainGuide: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Brass Long-Drop Hoist', values: { colorway: 'maritime_brass', accentColor: '', chainDrop: 1.35, spokeCount: 8, hasHandChainGuide: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active Hoist', values: { colorway: 'safety_yellow', accentColor: '#00E5FF', chainDrop: 1.05, spokeCount: 6, hasHandChainGuide: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Block Foundry Pulley', values: { colorway: 'foundry_iron', accentColor: '#FF9E2C', chainDrop: 1.20, spokeCount: 8, hasHandChainGuide: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['overhead_gantry_trolley', 'industrial_cargo_hook_crate', 'factory_winch_drum', 'steel_beam_clamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_yellow', 'foundry_iron', 'maritime_brass'], 'safety_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chainDrop = clamp(options.chainDrop, 0.75, 1.35, 1.0);
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasHandChainGuide = options.hasHandChainGuide !== undefined ? Boolean(options.hasHandChainGuide) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chainDrop, spokeCount, hasHandChainGuide, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_yellow: { shell: '#E5A924', frame: '#2E343E', sheave: '#C2CCD6', chain: '#6E7886', rubber: '#22262D', glow: '#FF9E2C', plate: '#1E232B' },
        foundry_iron: { shell: '#4E5766', frame: '#262B33', sheave: '#B4C0CC', chain: '#5E6774', rubber: '#1F2329', glow: '#FF3B6B', plate: '#1A1F26' },
        maritime_brass: { shell: '#C89238', frame: '#2C3742', sheave: '#DFB256', chain: '#6C747E', rubber: '#23282E', glow: '#00E5FF', plate: '#1E252D' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dropH = 1.02 * chainDrop * S;
    const rSheave = 0.27 * S;
    const rChainTrack = rSheave * 0.84;
    const loadHookPivotY = 0.34 * S;
    const sheaveY = loadHookPivotY + dropH;

    const L = strictLayout({
        S,
        chainDrop,
        spokeCount,
        hasHandChainGuide,
        dropH,
        rSheave,
        rChainTrack,
        sheaveW: 0.125 * S,
        cheekHalfZ: 0.115 * S,
        cheekThick: 0.044 * S,
        cheekW: 0.56 * S,
        cheekH: 0.68 * S,
        loadHookPivotY,
        sheaveY,
        topYokeY: sheaveY + rSheave + 0.145 * S,
        rLink: 0.036 * S,
        rLinkTube: 0.0115 * S,
        linkPitch: 0.064 * S,
        handWheelX: 0.34 * S,
        rHandWheel: 0.18 * S
    });

    const matShell = makeMat('mat_pulley_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.74,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pulley_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSheave = makeMat('mat_pulley_sheave', 'metal_hardware', {
        color: pal.sheave, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matChain = makeMat('mat_pulley_chain', 'metal_hardware', {
        color: pal.chain, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_pulley_rubber', 'cloth_accent', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_pulley_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pulley_shell) matByName.mat_pulley_shell.color.set(p.shell);
        if (matByName.mat_pulley_frame) matByName.mat_pulley_frame.color.set(p.frame);
        if (matByName.mat_pulley_sheave) matByName.mat_pulley_sheave.color.set(p.sheave);
        if (matByName.mat_pulley_chain) matByName.mat_pulley_chain.color.set(p.chain);
        if (matByName.mat_pulley_rubber) matByName.mat_pulley_rubber.color.set(p.rubber);
        if (matByName.mat_pulley_beacon) {
            matByName.mat_pulley_beacon.color.set(g);
            setDayEmissive(matByName.mat_pulley_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pulley_beacon, g, 1.60);
        }
        if (matByName.mat_pulley_gauge) {
            setDayEmissive(matByName.mat_pulley_gauge, g, 0.22);
            setNightEmissive(matByName.mat_pulley_gauge, g, 1.25);
        }
    });

    // 1. Primary Cheek Plates (Sculpted Teardrop Housing, Front & Back)
    const cheekPts = [
        [-0.27 * S, -0.18 * S],
        [-0.29 * S, 0.06 * S],
        [-0.22 * S, 0.28 * S],
        [-0.12 * S, 0.40 * S],
        [0.12 * S, 0.40 * S],
        [0.22 * S, 0.28 * S],
        [0.29 * S, 0.06 * S],
        [0.27 * S, -0.18 * S],
        [0.16 * S, -0.26 * S],
        [-0.16 * S, -0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.04 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const cheekFront = markNamedPart(makeMesh('pulley_cheek_front', cheekGeo, matShell));
    cheekFront.position.set(0, L.sheaveY, L.cheekHalfZ);
    const cheekRear = markNamedPart(makeMesh('pulley_cheek_rear', cheekGeo, matShell));
    cheekRear.position.set(0, L.sheaveY, -L.cheekHalfZ);
    animGroup.add(cheekFront, cheekRear);
    cheekGeo.dispose();

    // Inner Dark Iron Cheek Liners (Stepped inset for zero Z-fighting and layered silhouette)
    const linerGeo = makeRoundedBox(0.42 * S, 0.44 * S, 0.022 * S, 0.03 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const liner = makeMesh(`pulley_cheek_liner_${sgn > 0 ? 'f' : 'b'}`, linerGeo, matFrame);
        liner.position.set(0, L.sheaveY + 0.02 * S, sgn * (L.cheekHalfZ - L.cheekThick * 0.5 - 0.004 * S));
        animGroup.add(liner);
    }
    linerGeo.dispose();

    // 4 Perimeter Spacer Tie-Bolts bridging Front & Rear Cheek Plates
    const tieCoords = [
        [-0.21 * S, L.sheaveY + 0.20 * S],
        [0.21 * S, L.sheaveY + 0.20 * S],
        [-0.20 * S, L.sheaveY - 0.16 * S],
        [0.20 * S, L.sheaveY - 0.16 * S]
    ];
    const hexCapGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.022 * S, 0.032 * S], [0, 0.032 * S]
    ], 6);
    hexCapGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < tieCoords.length; i++) {
        const [tx, ty] = tieCoords[i];
        makeStrutBetween(`pulley_tie_bolt_${i + 1}`, [tx, ty, -L.cheekHalfZ], [tx, ty, L.cheekHalfZ], 0.022 * S, matFrame, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
        for (const sgn of [-1, 1]) {
            const cap = makeMesh(`pulley_tie_nut_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, hexCapGeo, matSheave);
            cap.position.set(tx, ty, sgn * (L.cheekHalfZ + L.cheekThick * 0.5 - 0.004 * S));
            if (sgn < 0) cap.rotation.y = Math.PI;
            animGroup.add(cap);
        }
    }
    hexCapGeo.dispose();

    // Curved Top Debris Shroud Arching Over Sheave
    const shroudPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = Math.PI * 0.14 + (i / 8) * Math.PI * 0.72;
        shroudPts.push([Math.cos(ang) * (L.rSheave + 0.048 * S), L.sheaveY + Math.sin(ang) * (L.rSheave + 0.048 * S), 0]);
    }
    const shroudGeo = makeTaperedTube(shroudPts, 0.016 * S, lodSeg(14, 10), 6, {
        profile: 'strap', aspect: 5.8, normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('pulley_top_shroud', shroudGeo, matFrame)));
    shroudGeo.dispose();

    // Twin Lower Rubber Impact Bumpers on Outer Cheek Edges
    const bumperGeo = makeRoundedBox(0.062 * S, 0.16 * S, L.cheekHalfZ * 2.25, 0.022 * S, 2, 2.35);
    for (const sgn of [-1, 1]) {
        const bumper = makeMesh(`pulley_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
        bumper.position.set(sgn * 0.285 * S, L.sheaveY - 0.08 * S, 0);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    // Front Recessed Load-Capacity Nameplate + Decal & Circular Tension Gauge
    const plateHost = makeMesh('pulley_nameplate_frame', makeRecessedPanel(0.28 * S, 0.11 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { face: '+z' }), matFrame);
    plateHost.position.set(0, L.sheaveY + 0.255 * S, L.cheekHalfZ + L.cheekThick * 0.5 + 0.006 * S);
    animGroup.add(plateHost);

    const matPlateDecal = makeCanvasDecal('mat_pulley_plate_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plate;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 18 - 22, 26); ctx2d.lineTo(x - 22, 26);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 26); ctx2d.lineTo(x + 18, h - 26);
            ctx2d.lineTo(x + 18 - 22, h); ctx2d.lineTo(x - 22, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('2T HOIST', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15, transparent: false });
    mountSurfaceDecal('pulley_nameplate_decal', plateHost, matPlateDecal, [0.235 * S, 0.072 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: animGroup
    });

    // Front Axle Bearing Boss + Circular Tension Dial Gauge
    const frontBossGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.036 * S], [0.092 * S, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(16, 12));
    frontBossGeo.rotateX(Math.PI * 0.5);
    const frontBoss = markNamedPart(makeMesh('pulley_front_axle_boss', frontBossGeo, matFrame));
    frontBoss.position.set(0, L.sheaveY, L.cheekHalfZ + L.cheekThick * 0.5 - 0.006 * S);
    animGroup.add(frontBoss);
    frontBossGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, lodSeg(18, 12));
    const gaugeRim = makeMesh('pulley_gauge_bezel', gaugeRimGeo, matSheave);
    gaugeRim.position.set(0, L.sheaveY, L.cheekHalfZ + L.cheekThick * 0.5 + 0.046 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pulley_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.9, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOAD', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pulley_tension_gauge', frontBoss, matGauge, [0.155 * S, 0.155 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Gearbox Dome & Cooling Ribs (Back-3/4 Polish)
    const rearDomeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.048 * S], [0.125 * S, 0.088 * S], [0.065 * S, 0.105 * S], [0, 0.105 * S]
    ], lodSeg(16, 12));
    rearDomeGeo.rotateX(-Math.PI * 0.5);
    const rearDome = markNamedPart(makeMesh('pulley_rear_gearbox_dome', rearDomeGeo, matFrame));
    rearDome.position.set(0, L.sheaveY, -(L.cheekHalfZ + L.cheekThick * 0.5 - 0.008 * S));
    animGroup.add(rearDome);
    rearDomeGeo.dispose();

    const ribGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const rib = makeMesh(`pulley_rear_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(0, L.sheaveY + (r - 1.5) * 0.055 * S, -(L.cheekHalfZ + L.cheekThick * 0.5 + 0.012 * S));
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 2. Top Suspension Yoke, Swivel Collar, Forged Top Hook & Asymmetric Load Beacon
    const crownBlock = markNamedPart(makeMesh('pulley_crown_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.14 * S, L.cheekHalfZ * 2.15, 0.028 * S, 2, 2.45)), matFrame));
    crownBlock.position.set(0, L.topYokeY - 0.02 * S, 0);
    animGroup.add(crownBlock);

    const topSwivelGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0.035 * S], [0.048 * S, 0.045 * S], [0.048 * S, 0.095 * S], [0.062 * S, 0.115 * S], [0, 0.115 * S]
    ], lodSeg(14, 10));
    const topSwivel = markNamedPart(makeMesh('pulley_top_swivel', topSwivelGeo, matSheave));
    topSwivel.position.set(0, L.topYokeY + 0.035 * S, 0);
    animGroup.add(topSwivel);
    topSwivelGeo.dispose();

    const topHookBaseY = L.topYokeY + 0.135 * S;
    const topHookPts = [
        [0, topHookBaseY - 0.02 * S, 0],
        [0.015 * S, topHookBaseY + 0.04 * S, 0],
        [0.078 * S, topHookBaseY + 0.095 * S, 0],
        [0.088 * S, topHookBaseY + 0.175 * S, 0],
        [0.020 * S, topHookBaseY + 0.235 * S, 0],
        [-0.068 * S, topHookBaseY + 0.215 * S, 0],
        [-0.092 * S, topHookBaseY + 0.145 * S, 0],
        [-0.072 * S, topHookBaseY + 0.102 * S, 0]
    ];
    const topHookRadii = [0.030 * S, 0.028 * S, 0.030 * S, 0.030 * S, 0.025 * S, 0.020 * S, 0.014 * S];
    const topHookGeo = makeTaperedTube(topHookPts, topHookRadii, lodSeg(18, 12), lodSeg(10, 8), { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('pulley_top_hook', topHookGeo, matChain)));
    topHookGeo.dispose();

    makeStrutBetween('pulley_top_hook_latch', [0.018 * S, topHookBaseY + 0.048 * S, 0], [-0.066 * S, topHookBaseY + 0.110 * S, 0], 0.0085 * S, matShell, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });

    // Asymmetric Overload Indicator Beacon on Upper-Left Shoulder
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.048 * S,0.032 * S], [0.038 * S, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const beaconBase = makeMesh('pulley_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.155 * S, L.topYokeY + 0.02 * S, 0.02 * S);
    beaconBase.rotation.z = 0.22;
    const beaconLensGeo = new THREE.SphereGeometry(0.038 * S, 10, 8);
    const beaconLens = markNamedPart(makeMesh('pulley_status_beacon', beaconLensGeo, matGlow, false));
    beaconLens.position.set(-0.167 * S, L.topYokeY + 0.074 * S, 0.02 * S);
    animGroup.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    // 3. Rotating Primary Grooved Sheave Wheel (rotor_pivot, centered at [0,0,0], aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sheaveY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfW = L.sheaveW * 0.5;
    const sheaveProfile = [
        [0.08 * S, -halfW],
        [L.rSheave, -halfW],
        [L.rSheave, -halfW * 0.65],
        [L.rSheave * 0.78, -halfW * 0.22],
        [L.rSheave * 0.78, halfW * 0.22],
        [L.rSheave, halfW * 0.65],
        [L.rSheave, halfW],
        [0.08 * S, halfW],
        [0.08 * S, -halfW]
    ];
    const sheaveGeo = makeLatheProfile(sheaveProfile, lodSeg(24, 16));
    sheaveGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('pulley_sheave_wheel', sheaveGeo, matSheave)));
    sheaveGeo.dispose();

    // Chain-Pocket Sprocket Ring inside the Sheave Groove
    const pocketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.spokeCount * 2, L.rSheave * 0.87, L.rSheave * 0.74, 0.42),
        0.042 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(makeMesh('pulley_chain_pocket_ring', pocketGeo, matFrame));
    pocketGeo.dispose();

    // Radial Spokes & Center Axle Hub
    const spokeLen = L.rSheave * 0.72;
    const spokeGeo = makeRoundedBox(spokeLen, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < L.spokeCount; i++) {
        const ang = (i / L.spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`pulley_sheave_spoke_${i + 1}`, spokeGeo, matSheave);
        spoke.position.set(Math.cos(ang) * spokeLen * 0.45, Math.sin(ang) * spokeLen * 0.45, 0);
        spoke.rotation.z = ang;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    const axleHubGeo = makeLatheProfile([
        [0, -0.095 * S], [0.088 * S, -0.095 * S], [0.088 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    axleHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('pulley_axle_hub', axleHubGeo, matFrame));
    axleHubGeo.dispose();

    // 4. Interlocking Forged Load Chain, Top Arc & Slack Chain Stopper
    const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 6, 10);
    linkGeo.scale(0.66, 1.18, 1.0);

    // Curved Top Chain Links Wrapping Around Sheave Groove
    const arcCount = 7;
    for (let i = 0; i < arcCount; i++) {
        const u = i / (arcCount - 1);
        const ang = Math.PI * 0.08 + u * Math.PI * 0.84;
        const lnk = makeMesh(`pulley_arc_link_${i + 1}`, linkGeo, matChain);
        lnk.position.set(Math.cos(ang) * L.rChainTrack, L.sheaveY + Math.sin(ang) * L.rChainTrack, 0);
        lnk.rotation.z = ang;
        if (i % 2 === 1) lnk.rotateY(Math.PI * 0.5);
        animGroup.add(lnk);
    }

    // Left Load Strand (-X) descending cleanly from Sheave to Lower Load Hook Pivot
    const loadTopY = L.sheaveY - 0.02 * S;
    const loadBotY = L.loadHookPivotY + 0.045 * S;
    const loadCount = Math.max(8, Math.round((loadTopY - loadBotY) / L.linkPitch));
    for (let i = 0; i <= loadCount; i++) {
        const t = i / loadCount;
        const ly = loadTopY - t * (loadTopY - loadBotY);
        const lnk = makeMesh(`pulley_load_link_${i + 1}`, linkGeo, matChain);
        lnk.position.set(-L.rChainTrack, ly, 0);
        if (i % 2 === 1) lnk.rotation.y = Math.PI * 0.5;
        animGroup.add(lnk);
    }

    // Right Slack Strand (+X) descending to a Cast-Iron Counterweight Stop Ball
    const slackBotY = L.loadHookPivotY + 0.24 * S;
    const slackCount = Math.max(6, Math.round((loadTopY - slackBotY) / L.linkPitch));
    for (let i = 0; i <= slackCount; i++) {
        const t = i / slackCount;
        const ly = loadTopY - t * (loadTopY - slackBotY);
        const lnk = makeMesh(`pulley_slack_link_${i + 1}`, linkGeo, matChain);
        lnk.position.set(L.rChainTrack, ly, 0);
        if (i % 2 === 1) lnk.rotation.y = Math.PI * 0.5;
        animGroup.add(lnk);
    }

    const stopBallGeo = makeLatheProfile([
        [0, -0.072 * S], [0.038 * S, -0.068 * S], [0.068 * S, -0.025 * S],
        [0.072 * S, 0.012 * S], [0.052 * S, 0.055 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(14, 10));
    const stopBall = markNamedPart(makeMesh('pulley_slack_stopper', stopBallGeo, matFrame));
    stopBall.position.set(L.rChainTrack, slackBotY - 0.055 * S, 0);
    animGroup.add(stopBall);
    stopBallGeo.dispose();

    const stopBufferGeo = new THREE.TorusGeometry(0.066 * S, 0.016 * S, 8, 14);
    stopBufferGeo.rotateX(Math.PI * 0.5);
    const stopBuffer = makeMesh('pulley_slack_buffer', stopBufferGeo, matRubber);
    stopBuffer.position.set(L.rChainTrack, slackBotY - 0.015 * S, 0);
    animGroup.add(stopBuffer);
    stopBufferGeo.dispose();

    // 5. Lower Articulated Load Hook Assembly (hook_pivot under animGroup, pendulum swing)
    const hookPivot = markNamedPart(mountPivotAtLocal('hook_pivot', animGroup, [-L.rChainTrack, L.loadHookPivotY, 0], {
        role: 'load_hook', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-35, 35] }
    }));

    const clevisBlock = makeMesh('pulley_load_clevis', makeRoundedBox(0.088 * S, 0.095 * S, 0.074 * S, 0.016 * S, 2, 2.4), matShell);
    clevisBlock.position.set(0, 0.015 * S, 0);
    hookPivot.add(clevisBlock);

    makeStrutBetween('pulley_clevis_pin', [0, 0.036 * S, -0.048 * S], [0, 0.036 * S, 0.048 * S], 0.015 * S, matSheave, {
        embed: 0.008 * S, radialSeg: 8, parent: hookPivot
    });

    const loadSwivelGeo = makeLatheProfile([
        [0, -0.095 * S], [0.036 * S, -0.095 * S], [0.036 * S, -0.052 * S], [0.056 * S, -0.042 * S], [0.056 * S, 0], [0, 0]
    ], lodSeg(14, 10));
    hookPivot.add(makeMesh('pulley_load_swivel', loadSwivelGeo, matSheave));
    loadSwivelGeo.dispose();

    const loadHookPts = [
        [0, -0.082 * S, 0],
        [-0.018 * S, -0.145 * S, 0],
        [-0.092 * S, -0.205 * S, 0],
        [-0.102 * S, -0.285 * S, 0],
        [-0.022 * S, -0.340 * S, 0],
        [0.074 * S, -0.315 * S, 0],
        [0.105 * S, -0.242 * S, 0],
        [0.084 * S, -0.195 * S, 0]
    ];
    const loadHookRadii = [0.032 * S, 0.030 * S, 0.032 * S, 0.034 * S, 0.034 * S, 0.028 * S, 0.022 * S, 0.014 * S];
    const loadHookGeo = makeTaperedTube(loadHookPts, loadHookRadii, lodSeg(18, 12), lodSeg(10, 8), { capEnds: true });
    hookPivot.add(markNamedPart(makeMesh('pulley_load_hook', loadHookGeo, matChain)));
    loadHookGeo.dispose();

    makeStrutBetween('pulley_load_hook_latch', [-0.022 * S, -0.148 * S, 0], [0.078 * S, -0.202 * S, 0], 0.009 * S, matShell, {
        embed: 0.008 * S, radialSeg: 6, parent: hookPivot
    });

    // 6. Optional Side Geared Hand-Chain Drive & Ratchet Brake (Structure Knob)
    if (L.hasHandChainGuide) {
        const gearHousing = markNamedPart(makeMesh('pulley_hand_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.16 * S, 0.026 * S, 2, 2.45)), matFrame));
        gearHousing.position.set(L.handWheelX * 0.56, L.sheaveY + 0.06 * S, -0.02 * S);
        animGroup.add(gearHousing);

        makeStrutBetween('pulley_drive_shaft', [0.08 * S, L.sheaveY, 0], [L.handWheelX + 0.05 * S, L.sheaveY + 0.06 * S, -0.02 * S], 0.034 * S, matSheave, {
            embed: 0.02 * S, radialSeg: 10, parent: animGroup
        });

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.handWheelX + 0.06 * S, L.sheaveY + 0.06 * S, -0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const handCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            makeCogPoints(12, L.rHandWheel, L.rHandWheel * 0.78, 0.44),
            0.056 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
        ));
        gearPivot.add(markNamedPart(makeMesh('pulley_hand_sprocket', handCogGeo, matSheave)));
        handCogGeo.dispose();

        const handHubGeo = makeLatheProfile([
            [0, -0.048 * S], [0.064 * S, -0.048 * S], [0.064 * S, 0.048 * S], [0, 0.048 * S]
        ], 12);
        handHubGeo.rotateX(Math.PI * 0.5);
        gearPivot.add(makeMesh('pulley_hand_hub', handHubGeo, matFrame));
        handHubGeo.dispose();

        // Protective Hand-Wheel Stripper Guard
        const guardPts = [];
        for (let i = 0; i <= 6; i++) {
            const ang = -Math.PI * 0.15 + (i / 6) * Math.PI * 1.1;
            guardPts.push([
                L.handWheelX + 0.06 * S + Math.cos(ang) * (L.rHandWheel + 0.034 * S),
                L.sheaveY + 0.06 * S + Math.sin(ang) * (L.rHandWheel + 0.034 * S),
                -0.02 * S
            ]);
        }
        const guardGeo = makeTaperedTube(guardPts, 0.012 * S, 12, 6, { profile: 'strap', aspect: 4.5, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh('pulley_hand_guard', guardGeo, matShell));
        guardGeo.dispose();

        // Hanging Pull-Chain Loop on Side Hand-Wheel
        const smallLinkGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 8);
        smallLinkGeo.scale(0.68, 1.18, 1.0);
        const pullTopY = L.sheaveY + 0.06 * S;
        const pullBotY = L.loadHookPivotY + 0.34 * S;
        const pullCenterX = L.handWheelX + 0.06 * S;
        const pullHalfSpan = L.rHandWheel * 0.80;
        const pullSteps = Math.max(6, Math.round((pullTopY - pullBotY) / (0.046 * S)));

        for (let i = 0; i <= pullSteps; i++) {
            const ly = pullTopY - (i / pullSteps) * (pullTopY - pullBotY);
            for (const sgn of [-1, 1]) {
                const pl = makeMesh(`pulley_hand_chain_${sgn > 0 ? 'o' : 'i'}_${i + 1}`, smallLinkGeo, matChain);
                pl.position.set(pullCenterX + sgn * pullHalfSpan, ly, -0.02 * S);
                if (i % 2 === 1) pl.rotation.y = Math.PI * 0.5;
                animGroup.add(pl);
            }
        }
        for (let b = 0; b < 5; b++) {
            const ang = Math.PI + (b / 4) * Math.PI;
            const bl = makeMesh(`pulley_hand_loop_${b + 1}`, smallLinkGeo, matChain);
            bl.position.set(pullCenterX + Math.cos(ang) * pullHalfSpan, pullBotY + Math.sin(ang) * (pullHalfSpan * 0.55), -0.02 * S);
            bl.rotation.z = ang + Math.PI * 0.5;
            if (b % 2 === 1) bl.rotateY(Math.PI * 0.5);
            animGroup.add(bl);
        }
        smallLinkGeo.dispose();

        // Ratchet Brake Lever on Gearbox
        makeStrutBetween('pulley_brake_lever', [L.handWheelX * 0.56, L.sheaveY + 0.16 * S, 0.02 * S], [L.handWheelX * 0.56 + 0.09 * S, L.sheaveY + 0.28 * S, 0.08 * S], 0.014 * S, matSheave, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
        const knobGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        const brakeKnob = makeMesh('pulley_brake_knob', knobGeo, matRubber);
        brakeKnob.position.set(L.handWheelX * 0.56 + 0.09 * S, L.sheaveY + 0.28 * S, 0.08 * S);
        animGroup.add(brakeKnob);
        knobGeo.dispose();
    }

    linkGeo.dispose();

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, topHookBaseY + 0.165 * S, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('hook_load', hookPivot, [0, -0.255 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([cheekFront, cheekRear, crownBlock], { name: 'col_pulley_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(hookPivot, { name: 'col_pulley_load_hook', type: 'box', parentNode: hookPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}