// Asset: torpedo_launch_tube | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Naval deck-mounted traversing torpedo launch tube with hollow bore, loaded warhead nose,
// articulated muzzle hatch, telescoping elevation piston, pressure gauge, and pneumatic manifolds.

export const meta = {
    id: 'torpedo_launch_tube',
    name: 'Naval Torpedo Launch Tube',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['torpedo', 'naval', 'launcher', 'submarine', 'military', 'machinery', 'ordnance'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'deep_sub_black', 'brass_dreadnought'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeCount: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        doorOpen: { type: 'number', group: 'state', default: 0.35, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Naval Slate Single Tube', values: { colorway: 'naval_slate', accentColor: '', tubeCount: 1, hasBlastShield: true, doorOpen: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sub Sealed Tube', values: { colorway: 'deep_sub_black', accentColor: '', tubeCount: 1, hasBlastShield: false, doorOpen: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple Deck Launcher', values: { colorway: 'naval_slate', accentColor: '', tubeCount: 3, hasBlastShield: true, doorOpen: 0.65, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Armed Twin Bank', values: { colorway: 'deep_sub_black', accentColor: '#00E5FF', tubeCount: 2, hasBlastShield: true, doorOpen: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Dreadnought Brass Twin', values: { colorway: 'brass_dreadnought', accentColor: '#FF9E2C', tubeCount: 2, hasBlastShield: false, doorOpen: 0.85, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['naval_depth_charge_rack', 'submarine_sonar_console', 'heavy_torpedo_ordnance', 'deck_ammunition_hoist'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'deep_sub_black', 'brass_dreadnought'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeCount = clampInt(options.tubeCount, 1, 3, 1);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const doorOpen = clamp(options.doorOpen, 0, 1, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeCount, hasBlastShield, doorOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: { hull: '#4E5D6C', iron: '#2F3640', steel: '#B8C4D0', brass: '#D4A24C', base: '#252A32', warhead: '#C93B4B', glow: '#FF9E2C' },
        deep_sub_black: { hull: '#2B313A', iron: '#1E2229', steel: '#9AA7B5', brass: '#C89B42', base: '#191D24', warhead: '#D4A24C', glow: '#00E5FF' },
        brass_dreadnought: { hull: '#3E4A47', iron: '#2B2F33', steel: '#C5CED8', brass: '#DFAA4F', base: '#23262A', warhead: '#B83A3A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubePitch = 0.56 * S;
    const bankHalfW = tubeCount === 1 ? 0.30 * S : (tubeCount === 2 ? 0.56 * S : 0.84 * S);
    const L = strictLayout({
        S,
        tubeCount,
        hasBlastShield: hasBlastShield ? 1 : 0,
        doorOpen,
        smooth: roleProfile.smoothness || 2.45,
        rBase: 0.72 * S,
        baseH: 0.22 * S,
        slewY: 0.34 * S,
        deckH: 0.14 * S,
        trunnionY: 1.02 * S,
        cradleHalfW: bankHalfW + 0.12 * S,
        tubeLen: 2.32 * S,
        tubeHalfL: 1.16 * S,
        rTubeOuter: 0.24 * S,
        rTubeInner: 0.185 * S,
        tubePitch,
        rFlask: 0.105 * S,
        rValve: 0.14 * S,
        rGauge: 0.085 * S,
        portX: 0.78 * S,
        portY: 0.14 * S,
        recoilStroke: 0.14 * S
    });

    const matBase = makeMat('mat_torp_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHull = makeMat('mat_torp_hull', 'primary_surface', { color: pal.hull, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.66, microKind: 'panel_lines', weathering: 'subtle' });
    const matIron = makeMat('mat_torp_iron', 'secondary_trim', { color: pal.iron, roughness: 0.56, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal' });
    const matSteel = makeMat('mat_torp_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_torp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matValve = makeMat('mat_torp_valve', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x' });
    const matBore = makeMat('mat_torp_bore', 'secondary_trim', { color: '#15181E', roughness: 0.82, metalness: 0.18 });
    const matWarhead = makeMat('mat_torp_warhead', 'cloth_accent', { color: pal.warhead, roughness: 0.36, metalness: 0.22 });
    const matBeacon = makeMat('mat_torp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_torp_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const r0 = w * 0.32;
            const r1 = w * 0.39;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + w * 0.24, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - w * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_torp_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#E6B422';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#E6B422';
        for (let x = 28; x < w - 36; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 54);
            ctx2d.lineTo(x + 24, h - 54);
            ctx2d.lineTo(x + 12, h - 28);
            ctx2d.lineTo(x - 12, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-48 LAUNCH', w * 0.5, 102, w - 76);
        ctx2d.fillStyle = '#E6B422';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PRESSURIZED TUBE', w * 0.5, 158, w - 76);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_torp_hull) matByName.mat_torp_hull.color.set(p.hull);
        if (matByName.mat_torp_iron) matByName.mat_torp_iron.color.set(p.iron);
        if (matByName.mat_torp_steel) matByName.mat_torp_steel.color.set(p.steel);
        if (matByName.mat_torp_brass) matByName.mat_torp_brass.color.set(p.brass);
        if (matByName.mat_torp_valve) matByName.mat_torp_valve.color.set(p.brass);
        if (matByName.mat_torp_base) matByName.mat_torp_base.color.set(p.base);
        if (matByName.mat_torp_warhead) matByName.mat_torp_warhead.color.set(p.warhead);
        if (matByName.mat_torp_beacon) {
            matByName.mat_torp_beacon.color.set(g);
            setDayEmissive(matByName.mat_torp_beacon, g, 0.30);
            setNightEmissive(matByName.mat_torp_beacon, g, 1.6);
        }
        if (matByName.mat_torp_gauge) {
            setDayEmissive(matByName.mat_torp_gauge, g, 0.22);
            setNightEmissive(matByName.mat_torp_gauge, g, 1.25);
        }
    });

    // ---- 1. Static Armored Deck Plinth & Slew Bearing Ring ----
    const baseGroup = makeGroup('torp_base_assembly');
    animGroup.add(baseGroup);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.08 * S],
        [L.rBase * 0.90, 0.14 * S],
        [L.rBase * 0.84, L.baseH],
        [0, L.baseH]
    ], 24);
    const plinth = markNamedPart(makeMesh('torp_deck_plinth', bakeConvexEdgeHighlight(plinthGeo), matBase));
    baseGroup.add(plinth);

    const slewRingGeo = makeLatheProfile([
        [0, L.baseH - 0.015 * S],
        [L.rBase * 0.78, L.baseH - 0.015 * S],
        [L.rBase * 0.78, L.slewY - 0.02 * S],
        [L.rBase * 0.70, L.slewY + 0.01 * S],
        [0, L.slewY + 0.01 * S]
    ], 24);
    const slewRing = markNamedPart(makeMesh('torp_slew_ring', bakeConvexEdgeHighlight(slewRingGeo), matIron));
    baseGroup.add(slewRing);

    const baseBoltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.036 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`torp_plinth_bolt_${i + 1}`, baseBoltGeo, matSteel);
        bolt.position.set(Math.cos(ang) * L.rBase * 0.91, 0.075 * S, Math.sin(ang) * L.rBase * 0.91);
        baseGroup.add(bolt);
    }
    baseBoltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.14 * S],
        [0.125 * S, 0.14 * S], [0.125 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`torp_air_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBase * 0.84), L.portY, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Traversing Turret Platform (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckW = Math.max(1.04 * S, L.cradleHalfW * 2 + 0.16 * S);
    const deckD = 1.18 * S;
    const turntableDeck = markNamedPart(makeMesh(
        'torp_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckH, deckD, 0.03 * S, 2, L.smooth)),
        matHull
    ));
    turntableDeck.position.set(0, L.deckH * 0.5 - 0.01 * S, 0);
    turretYaw.add(turntableDeck);

    // Twin armored trunnion cheek pedestals
    const trunnionLocalY = L.trunnionY - L.slewY;
    const cheekPts = [
        [-0.36 * S, 0],
        [0.36 * S, 0],
        [0.24 * S, trunnionLocalY + 0.10 * S],
        [-0.24 * S, trunnionLocalY + 0.10 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`torp_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matHull));
        cheek.position.set(sgn * (L.cradleHalfW + 0.04 * S), L.deckH - 0.02 * S, 0);
        turretYaw.add(cheek);

        const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.08 * S, 0.07 * S], [0, 0.07 * S]], 14);
        const cap = makeMesh(`torp_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.085 * S), trunnionLocalY, 0);
        turretYaw.add(cap);
        capGeo.dispose();
    }
    cheekGeo.dispose();

    // Rear pressurized pneumatic launch air-flasks on turntable deck (back-3/4 & top-down detail)
    const flaskGeo = makeLatheProfile([
        [0, 0], [L.rFlask * 0.72, 0.03 * S], [L.rFlask, 0.09 * S],
        [L.rFlask, 0.44 * S], [L.rFlask * 0.70, 0.51 * S], [0.038 * S, 0.53 * S],
        [0.038 * S, 0.58 * S], [0, 0.58 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flaskX = sgn * Math.min(deckW * 0.34, L.cradleHalfW - 0.12 * S);
        const flask = makeMesh(`torp_air_flask_${sgn > 0 ? 'l' : 'r'}`, flaskGeo, matSteel);
        flask.position.set(flaskX, L.deckH - 0.02 * S, -deckD * 0.34);
        turretYaw.add(flask);

        const strapGeo = new THREE.TorusGeometry(L.rFlask * 1.03, 0.014 * S, 8, 16);
        strapGeo.rotateX(Math.PI * 0.5);
        const strap = makeMesh(`torp_flask_band_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        strap.position.set(flaskX, L.deckH + 0.25 * S, -deckD * 0.34);
        turretYaw.add(strap);
        strapGeo.dispose();
    }
    flaskGeo.dispose();

    // Asymmetric hero side control manifold (+X side) with valve wheel (rotor_pivot), circular gauge & beacon
    const ctrlX = L.cradleHalfW + 0.17 * S;
    const ctrlBox = markNamedPart(makeMesh(
        'torp_control_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.36 * S, 0.36 * S, 0.02 * S, 2, L.smooth)),
        matIron
    ));
    ctrlBox.position.set(ctrlX, L.deckH + 0.17 * S, 0.04 * S);
    turretYaw.add(ctrlBox);

    // Rotary pressure valve wheel (rotor_pivot) on +X face of control manifold
    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [ctrlX + 0.13 * S, L.deckH + 0.17 * S, -0.04 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const stemGeo = makeLatheProfile([[0, -0.06 * S], [0.028 * S, -0.06 * S], [0.028 * S, 0.03 * S], [0, 0.03 * S]], 10);
    stemGeo.rotateZ(-Math.PI * 0.5);
    valvePivot.add(makeMesh('torp_valve_stem', stemGeo, matSteel));
    stemGeo.dispose();
    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 18);
    rimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('torp_valve_rim', rimGeo, matValve));
    rimGeo.dispose();
    const spokeGeo = makeRoundedBox(0.020 * S, L.rValve * 1.9, 0.020 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('torp_valve_spoke_1', spokeGeo, matValve);
    const sp2 = makeMesh('torp_valve_spoke_2', spokeGeo, matValve);
    sp2.rotation.x = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    spokeGeo.dispose();

    // Circular pressure gauge mounted on +Z front face of control manifold
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.92, 0.065 * S], [0, 0.065 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = makeMesh('torp_pressure_gauge_body', gaugeBodyGeo, matBrass);
    gaugeBody.position.set(ctrlX, L.deckH + 0.24 * S, 0.21 * S);
    turretYaw.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('torp_pressure_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYaw
    });

    // Status beacon atop control manifold
    const beaconBase = makeMesh(
        'torp_beacon_base',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.035 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 12),
        matIron
    );
    beaconBase.position.set(ctrlX, L.deckH + 0.34 * S, 0.04 * S);
    const beaconDome = makeMesh('torp_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matBeacon, false);
    beaconDome.position.set(ctrlX, L.deckH + 0.40 * S, 0.04 * S);
    turretYaw.add(beaconBase, beaconDome);

    // Optional armored operator blast shield (-X side of turntable)
    if (hasBlastShield) {
        const shieldX = -(L.cradleHalfW + 0.14 * S);
        const shieldPanel = markNamedPart(makeMesh(
            'torp_blast_shield',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.08 * S, 0.72 * S, 0.62 * S, 0.06 * S, 0.025 * S, 0.012 * S, { upAxis: '-x' })),
            matHull
        ));
        shieldPanel.position.set(shieldX, L.deckH + 0.35 * S, 0.06 * S);
        turretYaw.add(shieldPanel);

        const shieldBrace = makeStrutBetween(
            'torp_shield_brace',
            [shieldX + 0.03 * S, L.deckH + 0.12 * S, 0.06 * S],
            [-(L.cradleHalfW + 0.02 * S), L.deckH + 0.06 * S, 0.06 * S],
            [0.028 * S, 0.028 * S], matIron, { embed: 0.02 * S, parent: turretYaw }
        );
        turretYaw.add(shieldBrace);

        mountSurfaceDecal('torp_shield_stencil', shieldPanel, matStencil, [0.46 * S, 0.23 * S], {
            face: '-x', surfaceOffset: 0.005 * S, parent: turretYaw
        });
    } else {
        mountSurfaceDecal('torp_deck_stencil', turntableDeck, matStencil, [0.56 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: turretYaw
        });
    }

    // ---- 3. Elevating Cradle & Recoil Carriage (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 8] }
    }));

    const cradleW = Math.max(0.54 * S, (tubeCount - 1) * L.tubePitch + L.rTubeOuter * 2.15);
    const cradleBeam = markNamedPart(makeMesh(
        'torp_cradle_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(cradleW, 0.14 * S, 1.12 * S, 0.022 * S, 2, L.smooth)),
        matIron
    ));
    cradleBeam.position.set(0, -L.rTubeOuter - 0.04 * S, 0);
    barrelPitch.add(cradleBeam);

    // Side trunnion axle stubs bridging cradle to cheeks
    for (const sgn of [-1, 1]) {
        const axleStub = makeStrutBetween(
            `torp_trunnion_axle_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (cradleW * 0.45), -0.02 * S, 0],
            [sgn * (L.cradleHalfW + 0.06 * S), 0, 0],
            [0.055 * S, 0.055 * S], matSteel, { embed: 0.025 * S, parent: barrelPitch }
        );
        barrelPitch.add(axleStub);
    }

    // Telescoping elevation hydraulic piston linking turntable deck to elevating cradle
    buildTelescopingPiston(
        'torp_elev_piston',
        turretYaw, [0, L.deckH + 0.02 * S, 0.42 * S],
        barrelPitch, [0, -L.rTubeOuter - 0.08 * S, 0.46 * S],
        [0.042 * S, 0.024 * S],
        { cylinder: matIron, rod: matSteel },
        { embed: 0.025 * S, maxStrokeRatio: 1.55 }
    );

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, defaultOpenRatio: 0
    }));

    // Reusable thick-walled hollow torpedo tube profile (watertight, dark recessed bore, zero BackSide)
    const rO = L.rTubeOuter;
    const rI = L.rTubeInner;
    const hL = L.tubeHalfL;
    const tubeGeo = makeLatheProfile([
        [0, -hL],
        [rO * 0.96, -hL],
        [rO * 1.06, -hL + 0.06 * S],
        [rO * 1.06, -hL + 0.16 * S],
        [rO, -hL + 0.18 * S],
        [rO, hL - 0.16 * S],
        [rO * 1.08, hL - 0.14 * S],
        [rO * 1.08, hL],
        [rI, hL],
        [rI, hL - 0.58 * S],
        [0, hL - 0.58 * S]
    ], 24);
    tubeGeo.rotateX(Math.PI * 0.5);

    const boreLinerGeo = makeLatheProfile([
        [0, hL - 0.56 * S],
        [rI * 0.985, hL - 0.56 * S],
        [rI * 0.985, hL - 0.015 * S],
        [rI * 0.96, hL - 0.015 * S],
        [0, hL - 0.56 * S]
    ], 20);
    boreLinerGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, hL - 0.54 * S],
        [rI * 0.80, hL - 0.54 * S],
        [rI * 0.80, hL - 0.24 * S],
        [rI * 0.62, hL - 0.12 * S],
        [rI * 0.28, hL - 0.05 * S],
        [0, hL - 0.03 * S]
    ], 18);
    warheadGeo.rotateX(Math.PI * 0.5);

    const fuseGeo = makeLatheProfile([
        [0, hL - 0.055 * S],
        [rI * 0.22, hL - 0.055 * S],
        [rI * 0.18, hL - 0.015 * S],
        [0, hL - 0.012 * S]
    ], 12);
    fuseGeo.rotateX(Math.PI * 0.5);

    const bandGeo = new THREE.TorusGeometry(rO * 1.03, 0.022 * S, 8, 22);
    const breechWheelGeo = new THREE.TorusGeometry(rO * 0.56, 0.020 * S, 8, 16);
    const hatchGeo = makeLatheProfile([
        [0, 0],
        [rO * 1.04, 0],
        [rO * 1.04, 0.042 * S],
        [rO * 0.82, 0.088 * S],
        [0, 0.095 * S]
    ], 20);
    hatchGeo.rotateX(Math.PI * 0.5);

    const openAng = doorOpen * (Math.PI * 0.56);
    const tubeOffsetsX = tubeCount === 1 ? [0] : (tubeCount === 2 ? [-L.tubePitch * 0.5, L.tubePitch * 0.5] : [-L.tubePitch, 0, L.tubePitch]);

    for (let idx = 0; idx < tubeOffsetsX.length; idx++) {
        const tx = tubeOffsetsX[idx];
        const tag = tubeCount === 1 ? 'main' : `${idx + 1}`;
        const isPrimaryLid = (tubeCount === 1) || (tubeCount === 3 && idx === 1) || (tubeCount === 2 && idx === 0);

        const tubeMesh = markNamedPart(makeMesh(`torp_launch_tube_${tag}`, bakeConvexEdgeHighlight(tubeGeo.clone()), matHull));
        tubeMesh.position.set(tx, 0, 0);
        recoilPivot.add(tubeMesh);

        const boreMesh = makeMesh(`torp_bore_liner_${tag}`, boreLinerGeo, matBore);
        boreMesh.position.set(tx, 0, 0);
        recoilPivot.add(boreMesh);

        // Loaded torpedo warhead nose visible inside open bore
        const warhead = makeMesh(`torp_warhead_nose_${tag}`, warheadGeo, matWarhead);
        warhead.position.set(tx, 0, 0);
        const fuse = makeMesh(`torp_warhead_fuse_${tag}`, fuseGeo, matBrass);
        fuse.position.set(tx, 0, 0);
        recoilPivot.add(warhead, fuse);

        // Reinforcing structural clamp bands along tube
        for (const [bIdx, bz] of [-0.52 * S, 0.0, 0.52 * S].entries()) {
            const band = makeMesh(`torp_clamp_band_${tag}_${bIdx + 1}`, bandGeo, matIron);
            band.position.set(tx, 0, bz);
            recoilPivot.add(band);
        }

        // Top pressurized air transfer pipe along dorsal spine
        const dorsalPipe = makeMesh(
            `torp_dorsal_pipe_${tag}`,
            makeTaperedTube(
                [[tx, rO + 0.03 * S, -hL + 0.14 * S], [tx, rO + 0.055 * S, 0], [tx, rO + 0.03 * S, hL - 0.24 * S]],
                [0.026 * S, 0.026 * S, 0.024 * S], 10, 8
            ),
            matSteel
        );
        recoilPivot.add(dorsalPipe);

        // Rear watertight breech locking door & handwheel (back-3/4 focal detail)
        const breechDoor = makeMesh(`torp_breech_door_${tag}`, hatchGeo, matIron);
        breechDoor.rotation.y = Math.PI;
        breechDoor.position.set(tx, 0, -hL + 0.01 * S);
        recoilPivot.add(breechDoor);

        const breechWheel = makeMesh(`torp_breech_wheel_${tag}`, breechWheelGeo, matBrass);
        breechWheel.position.set(tx, 0, -hL - 0.10 * S);
        recoilPivot.add(breechWheel);

        const breechHub = makeStrutBetween(
            `torp_breech_hub_${tag}`,
            [tx, 0, -hL - 0.02 * S],
            [tx, 0, -hL - 0.11 * S],
            [0.032 * S, 0.028 * S], matSteel, { embed: 0.015 * S, parent: recoilPivot }
        );
        recoilPivot.add(breechHub);

        // Hinged watertight front muzzle hatch (primary uses lid_pivot with zeroed rest pose)
        const hingePos = [tx, rO + 0.015 * S, hL + 0.01 * S];
        const hingeHost = isPrimaryLid
            ? markNamedPart(mountPivotAtLocal('lid_pivot', recoilPivot, hingePos, {
                role: 'muzzle_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: doorOpen
            }))
            : makeGroup(`torp_hatch_hinge_${tag}`);
        if (!isPrimaryLid) {
            hingeHost.position.set(hingePos[0], hingePos[1], hingePos[2]);
            recoilPivot.add(hingeHost);
        }

        const hingeKnuckle = makeMesh(
            `torp_hatch_knuckle_${tag}`,
            makeRoundedBox(0.14 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5),
            matBrass
        );
        hingeHost.add(hingeKnuckle);

        const lidOffset = makeOffsetGroup(hingeHost, `torp_hatch_offset_${tag}`, { rot: [-openAng, 0, 0] });
        const hatchLid = markNamedPart(makeMesh(`torp_muzzle_hatch_${tag}`, hatchGeo, matHull));
        hatchLid.position.set(0, -(rO + 0.015 * S), 0);
        lidOffset.add(hatchLid);

        const hatchDog = makeMesh(
            `torp_hatch_dog_${tag}`,
            makeRoundedBox(0.06 * S, 0.10 * S, 0.045 * S, 0.010 * S, 1, 2.5),
            matBrass
        );
        hatchDog.position.set(0, -(rO * 2.02), 0.045 * S);
        lidOffset.add(hatchDog);
    }

    tubeGeo.dispose();
    boreLinerGeo.dispose();
    warheadGeo.dispose();
    fuseGeo.dispose();
    bandGeo.dispose();
    breechWheelGeo.dispose();
    hatchGeo.dispose();

    // Cross-brace tying multi-tube banks together
    if (tubeCount > 1) {
        const tieW = (tubeCount - 1) * L.tubePitch;
        for (const [tIdx, tz] of [-0.52 * S, 0.52 * S].entries()) {
            const tieBar = makeMesh(
                `torp_bank_tie_${tIdx + 1}`,
                makeRoundedBox(tieW, 0.07 * S, 0.09 * S, 0.014 * S, 1, 2.5),
                matIron
            );
            tieBar.position.set(0, 0, tz);
            recoilPivot.add(tieBar);
        }
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    const primaryMuzzleX = tubeCount === 2 ? -L.tubePitch * 0.5 : 0;
    addSocket('turret_muzzle', recoilPivot, [primaryMuzzleX, 0, L.tubeHalfL + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_torp_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turntableDeck, { name: 'col_torp_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_torp_tube', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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