// Asset: rts_attack_drone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rts_attack_drone',
    name: 'RTS Attack Drone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'aerial_attack', 'turret_aim', 'vfx_thrusters'],
    sceneTags: ['rts', 'drone', 'attack_drone', 'uav', 'scifi', 'military', 'vtol', 'turret'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_slate', options: ['vanguard_slate', 'desert_sand', 'crimson_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        bladeCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard VTOL Gunship',
            values: { colorway: 'vanguard_slate', accentColor: '', wingSpan: 1.0, bladeCount: 4, hasMissilePods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Scout',
            values: { colorway: 'desert_sand', accentColor: '', wingSpan: 0.85, bladeCount: 3, hasMissilePods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Assault Gunship',
            values: { colorway: 'crimson_ops', accentColor: '', wingSpan: 1.25, bladeCount: 6, hasMissilePods: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Strike Mode',
            values: { colorway: 'vanguard_slate', accentColor: '#00E5FF', wingSpan: 1.05, bladeCount: 4, hasMissilePods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Interceptor Frame',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', wingSpan: 1.15, bladeCount: 5, hasMissilePods: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rts_mobile_radar_van', 'rts_plasma_defense_turret', 'rts_supply_harvester', 'rts_drone_charging_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_slate', 'desert_sand', 'crimson_ops'], 'vanguard_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.85, 1.25, 1.0);
    const bladeCount = clampInt(options.bladeCount, 3, 6, 4);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, bladeCount, hasMissilePods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        vanguard_slate: { armor: '#465466', trim: '#28303B', frame: '#6F7D8C', rotor: '#B8C4D0', stripe: '#2F6FD6', glow: '#00E5FF' },
        desert_sand: { armor: '#C9AE82', trim: '#3A352E', frame: '#6A655C', rotor: '#C8C2B4', stripe: '#D4A24C', glow: '#FF9E2C' },
        crimson_ops: { armor: '#424752', trim: '#23262E', frame: '#5E6674', rotor: '#B6C0CC', stripe: '#C93B4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wingSpan,
        bladeCount,
        hasMissilePods,
        skidH: 0.044 * S,
        skidY: 0.022 * S,
        skidHalfX: 0.38 * S,
        skidFrontZ: 0.14 * S,
        skidRearZ: -0.48 * S,
        hullY: 0.48 * S,
        hullHalfW: 0.34 * S,
        hullH: 0.32 * S,
        hullHalfL: 0.72 * S,
        nacelleX: 0.78 * S * wingSpan,
        nacelleY: 0.53 * S,
        nacelleZ: 0.02 * S,
        rDuctOuter: 0.28 * S,
        rDuctInner: 0.235 * S,
        ductH: 0.11 * S,
        rRotorHub: 0.062 * S,
        turretY: 0.28 * S,
        turretZ: 0.44 * S,
        rTurretCollar: 0.105 * S,
        recoilStroke: 0.055 * S,
        rThruster: 0.085 * S,
        rOptic: 0.068 * S
    });

    const sm = roleProfile.smoothness || 2.4;
    const matArmor = makeMat('mat_drone_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.30, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.18, hdrMetalness: 0.36, microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_drone_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_drone_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_drone_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.10
    });
    const matOptic = makeMat('mat_drone_optic', 'glass_clear', {
        color: '#102436', roughness: 0.10, metalness: 0.38, hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_drone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drone_armor) matByName.mat_drone_armor.color.set(p.armor);
        if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
        if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
        if (matByName.mat_drone_rotor) matByName.mat_drone_rotor.color.set(p.rotor);
        if (matByName.mat_drone_stripe) matByName.mat_drone_stripe.color.set(p.stripe);
        if (matByName.mat_drone_glow) {
            matByName.mat_drone_glow.color.set(g);
            setDayEmissive(matByName.mat_drone_glow, g, 0.34);
            setNightEmissive(matByName.mat_drone_glow, g, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-180, 180], z: [-22, 22] }
    }));

    const makeHullHex = (hw, topY, chineY, botY) => [
        [-hw * 0.62, topY],
        [hw * 0.62, topY],
        [hw, chineY],
        [hw * 0.78, botY],
        [-hw * 0.78, botY],
        [-hw, chineY]
    ];
    const hullPath = [
        [0, L.hullY + 0.01 * S, -L.hullHalfL],
        [0, L.hullY + 0.01 * S, -0.44 * S],
        [0, L.hullY, -0.08 * S],
        [0, L.hullY - 0.01 * S, 0.30 * S],
        [0, L.hullY - 0.02 * S, 0.58 * S],
        [0, L.hullY - 0.03 * S, L.hullHalfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullHex(0.20 * S, 0.09 * S, 0.01 * S, -0.08 * S) },
        { t: 0.20, profile: makeHullHex(0.30 * S, 0.14 * S, 0.02 * S, -0.13 * S) },
        { t: 0.45, profile: makeHullHex(L.hullHalfW, 0.16 * S, 0.02 * S, -0.16 * S) },
        { t: 0.72, profile: makeHullHex(0.31 * S, 0.14 * S, 0.01 * S, -0.14 * S) },
        { t: 0.90, profile: makeHullHex(0.22 * S, 0.09 * S, -0.01 * S, -0.10 * S) },
        { t: 1.00, profile: makeHullHex(0.11 * S, 0.05 * S, -0.01 * S, -0.05 * S) }
    ];
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 18,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: false
    }));
    const hullMesh = markNamedPart(makeMesh('drone_fuselage_hull', hullGeo, matArmor));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const carapaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.085 * S, 0.78 * S, 0.024 * S, 2, sm, 0.84));
    const carapaceMesh = markNamedPart(makeMesh('drone_dorsal_carapace', carapaceGeo, matArmor));
    carapaceMesh.position.set(0, L.hullY + 0.165 * S, -0.04 * S);
    chassisPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    const stripeGeo = makeRoundedBox(0.12 * S, 0.022 * S, 0.70 * S, 0.006 * S, 1, 2.5);
    const dorsalStripe = makeMesh('drone_dorsal_stripe', stripeGeo, matStripe);
    dorsalStripe.position.set(0, L.hullY + 0.206 * S, -0.04 * S);
    chassisPivot.add(dorsalStripe);
    stripeGeo.dispose();

    const matHullDecal = makeCanvasDecal('mat_drone_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DRN-04', w * 0.5, h * 0.34, w * 0.82);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.22, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.52);
        ctx2d.lineTo(w * 0.78, h * 0.72);
        ctx2d.lineTo(w * 0.70, h * 0.82);
        ctx2d.lineTo(w * 0.50, h * 0.66);
        ctx2d.lineTo(w * 0.30, h * 0.82);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('drone_livery_decal', carapaceMesh, matHullDecal, [0.32 * S, 0.18 * S], {
        face: '+y',
        offsetUV: [0, 0.16 * S],
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: chassisPivot
    });

    const nosePanelGeo = makeRecessedPanel(0.24 * S, 0.12 * S, 0.08 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' });
    const nosePanel = markNamedPart(makeMesh('drone_sensor_bezel', nosePanelGeo, matTrim));
    nosePanel.position.set(0, L.hullY - 0.02 * S, L.hullHalfL - 0.02 * S);
    chassisPivot.add(nosePanel);
    nosePanelGeo.dispose();

    const opticGeo = makeLatheProfile([
        [0, 0],
        [L.rOptic, 0],
        [L.rOptic * 0.94, 0.026 * S],
        [L.rOptic * 0.60, 0.050 * S],
        [0, 0.058 * S]
    ], 16);
    opticGeo.rotateX(Math.PI * 0.5);
    const opticMesh = markNamedPart(makeMesh('drone_optic_lens', opticGeo, matOptic));
    opticMesh.position.set(0, L.hullY - 0.02 * S, L.hullHalfL - 0.01 * S);
    chassisPivot.add(opticMesh);
    opticGeo.dispose();

    const opticRingGeo = new THREE.TorusGeometry(L.rOptic * 1.05, 0.010 * S, 8, 20);
    const opticRing = makeMesh('drone_optic_ring', opticRingGeo, matGlow, false);
    opticRing.position.set(0, L.hullY - 0.02 * S, L.hullHalfL + 0.022 * S);
    chassisPivot.add(opticRing);
    opticRingGeo.dispose();

    const finGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`drone_cooling_louver_${i + 1}`, finGeo, matTrim);
        louver.position.set(0, L.hullY + 0.175 * S - i * 0.012 * S, -0.45 * S - i * 0.062 * S);
        chassisPivot.add(louver);
    }
    finGeo.dispose();

    const cheekIntakeGeo = makeRecessedPanel(0.06 * S, 0.11 * S, 0.34 * S, 0.016 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' });
    const cheekIntakeL = makeMesh('drone_side_intake_l', cheekIntakeGeo, matTrim);
    cheekIntakeL.position.set(L.hullHalfW - 0.02 * S, L.hullY - 0.01 * S, 0.24 * S);
    chassisPivot.add(cheekIntakeL);
    cheekIntakeGeo.dispose();

    const cheekIntakeGeoR = makeRecessedPanel(0.06 * S, 0.11 * S, 0.34 * S, 0.016 * S, 0.026 * S, 0.008 * S, { upAxis: '-x' });
    const cheekIntakeR = makeMesh('drone_side_intake_r', cheekIntakeGeoR, matTrim);
    cheekIntakeR.position.set(-(L.hullHalfW - 0.02 * S), L.hullY - 0.01 * S, 0.24 * S);
    chassisPivot.add(cheekIntakeR);
    cheekIntakeGeoR.dispose();

    const ductProfile = [
        [L.rDuctInner, -L.ductH * 0.5],
        [L.rDuctOuter - 0.015 * S, -L.ductH * 0.5],
        [L.rDuctOuter, -L.ductH * 0.32],
        [L.rDuctOuter, L.ductH * 0.32],
        [L.rDuctOuter - 0.015 * S, L.ductH * 0.5],
        [L.rDuctInner, L.ductH * 0.5],
        [L.rDuctInner - 0.006 * S, 0],
        [L.rDuctInner, -L.ductH * 0.5]
    ];
    const ductGeo = bakeConvexEdgeHighlight(makeLatheProfile(ductProfile, 24));
    const motorPodGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.052 * S, -0.075 * S],
        [L.rRotorHub * 1.12, -0.025 * S],
        [L.rRotorHub * 1.12, 0.022 * S],
        [0, 0.022 * S]
    ], 14);
    const spinnerGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rRotorHub, -0.018 * S],
        [L.rRotorHub * 0.88, 0.028 * S],
        [0, 0.048 * S]
    ], 14);
    const bladeLen = L.rDuctInner - L.rRotorHub - 0.016 * S;
    const bladeGeo = makeRoundedBox(bladeLen, 0.010 * S, 0.046 * S, 0.003 * S, 1, 2.5);
    const wingletPts = [
        [0, -0.05 * S],
        [0.14 * S, -0.05 * S],
        [0.09 * S, 0.14 * S],
        [-0.03 * S, 0.11 * S]
    ];
    const wingletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingletPts, 0.026 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
    const navLedGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const statorGeo = makeRoundedBox(L.rDuctInner - L.rRotorHub + 0.024 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wingStartX = sgn * (L.hullHalfW - 0.08 * S);
        const wingEndX = sgn * (L.nacelleX - L.rDuctOuter + 0.045 * S);
        const wingGeo = bakeConvexEdgeHighlight(makeLoftSurface(
            [
                [wingStartX, L.hullY + 0.02 * S, L.nacelleZ + 0.02 * S],
                [wingEndX, L.nacelleY, L.nacelleZ]
            ],
            [
                { t: 0, profile: 'airfoil', thickness: 0.105 * S, chord: 0.42 * S },
                { t: 1, profile: 'airfoil', thickness: 0.075 * S, chord: 0.28 * S }
            ],
            { tubularSeg: 6, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], mirrorSide: tag }
        ));
        const wingMesh = markNamedPart(makeMesh(`drone_wing_${tag}`, wingGeo, matArmor));
        chassisPivot.add(wingMesh);
        wingGeo.dispose();

        const ductMesh = markNamedPart(makeMesh(`drone_duct_shroud_${tag}`, ductGeo, matTrim));
        ductMesh.position.set(sgn * L.nacelleX, L.nacelleY, L.nacelleZ);
        chassisPivot.add(ductMesh);

        const motorPod = makeMesh(`drone_motor_pod_${tag}`, motorPodGeo, matFrame);
        motorPod.position.set(sgn * L.nacelleX, L.nacelleY - 0.01 * S, L.nacelleZ);
        chassisPivot.add(motorPod);

        for (let st = 0; st < 3; st++) {
            const ang = (st * Math.PI * 2) / 3 + (sgn > 0 ? 0.35 : -0.35);
            const rMid = (L.rRotorHub + L.rDuctInner) * 0.5;
            const vane = makeMesh(`drone_stator_${tag}_${st + 1}`, statorGeo, matFrame);
            vane.position.set(
                sgn * L.nacelleX + Math.cos(ang) * rMid,
                L.nacelleY - 0.032 * S,
                L.nacelleZ + Math.sin(ang) * rMid
            );
            vane.rotation.y = -ang;
            chassisPivot.add(vane);
        }

        const rotorName = sgn > 0 ? 'rotor_pivot' : 'rotor_r_pivot';
        const rotorPivot = markNamedPart(mountPivotAtLocal(rotorName, chassisPivot, [sgn * L.nacelleX, L.nacelleY + 0.016 * S, L.nacelleZ], {
            role: 'vtol_rotor',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sgn > 0 ? 180 : -180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rotorPivot.add(makeMesh(`drone_rotor_hub_${tag}`, spinnerGeo, matRotor));

        for (let b = 0; b < L.bladeCount; b++) {
            const bAng = (b * Math.PI * 2) / L.bladeCount;
            const blade = makeMesh(`drone_rotor_blade_${tag}_${b + 1}`, bladeGeo, matRotor);
            const rCenter = L.rRotorHub + bladeLen * 0.46;
            blade.position.set(Math.cos(bAng) * rCenter, 0.004 * S, Math.sin(bAng) * rCenter);
            blade.rotation.set(sgn * 0.22, -bAng, 0);
            rotorPivot.add(blade);
        }

        const winglet = makeMesh(`drone_winglet_${tag}`, wingletGeo, matStripe);
        winglet.position.set(sgn * (L.nacelleX + L.rDuctOuter - 0.006 * S), L.nacelleY + 0.01 * S, L.nacelleZ - 0.02 * S);
        winglet.rotation.z = -sgn * 0.18;
        chassisPivot.add(winglet);

        const navLed = makeMesh(`drone_nav_led_${tag}`, navLedGeo, matGlow, false);
        navLed.position.set(sgn * (L.nacelleX + L.rDuctOuter + 0.008 * S), L.nacelleY + 0.02 * S, L.nacelleZ + 0.08 * S);
        chassisPivot.add(navLed);

        if (L.hasMissilePods) {
            const podX = sgn * (L.hullHalfW + (L.nacelleX - L.rDuctOuter - L.hullHalfW) * 0.55);
            const podY = L.hullY - 0.105 * S;
            const pylon = makeMesh(`drone_missile_pylon_${tag}`, makeRoundedBox(0.044 * S, 0.11 * S, 0.22 * S, 0.008 * S, 1, 2.4), matFrame);
            pylon.position.set(podX, L.hullY - 0.03 * S, L.nacelleZ + 0.02 * S);
            chassisPivot.add(pylon);

            const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.125 * S, 0.36 * S, 0.020 * S, 2, 2.4));
            const podBody = markNamedPart(makeMesh(`drone_missile_pod_${tag}`, podBodyGeo, matTrim));
            podBody.position.set(podX, podY, L.nacelleZ + 0.04 * S);
            chassisPivot.add(podBody);
            podBodyGeo.dispose();

            const warheadGeo = makeLatheProfile([
                [0, 0],
                [0.022 * S, 0],
                [0.021 * S, 0.032 * S],
                [0.012 * S, 0.056 * S],
                [0, 0.066 * S]
            ], 10);
            warheadGeo.rotateX(Math.PI * 0.5);
            for (const mx of [-0.034 * S, 0.034 * S]) {
                for (const my of [-0.028 * S, 0.028 * S]) {
                    const wh = makeMesh(`drone_missile_tip_${tag}_${mx > 0 ? 'a' : 'b'}_${my > 0 ? 'u' : 'd'}`, warheadGeo, matStripe);
                    wh.position.set(podX + mx, podY + my, L.nacelleZ + 0.20 * S);
                    chassisPivot.add(wh);
                }
            }
            warheadGeo.dispose();
        }
    }
    ductGeo.dispose();
    motorPodGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();
    wingletGeo.dispose();
    navLedGeo.dispose();
    statorGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, L.turretZ], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const collarGeo = makeLatheProfile([
        [0, 0.06 * S],
        [L.rTurretCollar, 0.06 * S],
        [L.rTurretCollar * 1.06, -0.018 * S],
        [L.rTurretCollar * 0.86, -0.032 * S],
        [0, -0.032 * S]
    ], 16);
    turretYawPivot.add(makeMesh('drone_turret_collar', collarGeo, matFrame));
    collarGeo.dispose();

    const cheekGeo = makeRoundedBox(0.026 * S, 0.088 * S, 0.092 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`drone_turret_trunnion_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
        cheek.position.set(sx * 0.068 * S, -0.056 * S, 0);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, -0.082 * S, 0], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 12] }
    }));

    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.078 * S, 0.165 * S, 0.014 * S, 2, 2.4));
    barrelPitchPivot.add(markNamedPart(makeMesh('drone_cannon_receiver', receiverGeo, matTrim)));
    receiverGeo.dispose();

    const ammoDrumGeo = makeLatheProfile([
        [0, -0.048 * S],
        [0.036 * S, -0.048 * S],
        [0.040 * S, 0],
        [0.036 * S, 0.048 * S],
        [0, 0.048 * S]
    ], 12);
    ammoDrumGeo.rotateZ(Math.PI * 0.5);
    const ammoDrum = makeMesh('drone_cannon_ammo_drum', ammoDrumGeo, matStripe);
    ammoDrum.position.set(0, -0.032 * S, -0.042 * S);
    barrelPitchPivot.add(ammoDrum);
    ammoDrumGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.006 * S, 0.065 * S], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.016 * S, 0.135 * S],
        [0.022 * S, 0.145 * S],
        [0.022 * S, 0.185 * S],
        [0.012 * S, 0.185 * S],
        [0, 0.175 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const barrel = makeMesh(`drone_autocannon_barrel_${sx > 0 ? 'l' : 'r'}`, barrelGeo, matFrame);
        barrel.position.set(sx * 0.026 * S, 0, 0);
        recoilPivot.add(barrel);
    }
    barrelGeo.dispose();

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rThruster * 0.86, 0],
        [L.rThruster, 0.08 * S],
        [L.rThruster * 0.80, 0.15 * S],
        [L.rThruster * 0.62, 0.15 * S],
        [0, 0.10 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    const coreDiscGeo = makeLatheProfile([
        [0, 0],
        [L.rThruster * 0.58, 0],
        [L.rThruster * 0.52, 0.018 * S],
        [0, 0.018 * S]
    ], 12);
    coreDiscGeo.rotateX(-Math.PI * 0.5);
    const vTailPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.14 * S, 0.24 * S],
        [-0.04 * S, 0.20 * S]
    ];
    const vTailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vTailPts, 0.024 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nozzle = markNamedPart(makeMesh(`drone_thruster_nozzle_${tag}`, nozzleGeo, matFrame));
        nozzle.position.set(sgn * 0.135 * S, L.hullY + 0.005 * S, -L.hullHalfL + 0.04 * S);
        chassisPivot.add(nozzle);

        const core = makeMesh(`drone_thruster_core_${tag}`, coreDiscGeo, matGlow, false);
        core.position.set(sgn * 0.135 * S, L.hullY + 0.005 * S, -L.hullHalfL - 0.075 * S);
        chassisPivot.add(core);

        const vTail = markNamedPart(makeMesh(`drone_vtail_fin_${tag}`, vTailGeo, matArmor));
        vTail.position.set(sgn * 0.19 * S, L.hullY + 0.07 * S, -L.hullHalfL + 0.05 * S);
        vTail.rotation.z = -sgn * 0.42;
        chassisPivot.add(vTail);
    }
    nozzleGeo.dispose();
    coreDiscGeo.dispose();
    vTailGeo.dispose();

    const mastBase = makeMesh('drone_comms_base', makeRoundedBox(0.09 * S, 0.045 * S, 0.11 * S, 0.010 * S, 1, 2.4), matTrim);
    mastBase.position.set(0.18 * S, L.hullY + 0.205 * S, -0.26 * S);
    chassisPivot.add(mastBase);

    makeStrutBetween(
        'drone_comms_mast',
        [0.18 * S, L.hullY + 0.21 * S, -0.26 * S],
        [0.22 * S, L.hullY + 0.39 * S, -0.32 * S],
        [0.014 * S, 0.009 * S],
        matFrame,
        { embed: 0.015 * S, parent: chassisPivot }
    );
    const radarDishGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0.014 * S],
        [0.072 * S, 0.032 * S],
        [0.064 * S, 0.038 * S],
        [0, 0.016 * S]
    ], 14);
    radarDishGeo.rotateX(Math.PI * 0.42);
    const radarDish = markNamedPart(makeMesh('drone_uplink_dish', radarDishGeo, matRotor));
    radarDish.position.set(0.22 * S, L.hullY + 0.39 * S, -0.32 * S);
    chassisPivot.add(radarDish);
    radarDishGeo.dispose();

    const battPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.24 * S, 0.014 * S, 2, 2.4));
    const battPack = markNamedPart(makeMesh('drone_battery_pack', battPackGeo, matTrim));
    battPack.position.set(-0.20 * S, L.hullY + 0.195 * S, -0.18 * S);
    chassisPivot.add(battPack);
    battPackGeo.dispose();

    const chargeLed = makeMesh('drone_charge_strip', makeRoundedBox(0.024 * S, 0.018 * S, 0.15 * S, 0.004 * S, 1, 2.4), matGlow, false);
    chargeLed.position.set(-0.245 * S, L.hullY + 0.205 * S, -0.18 * S);
    chassisPivot.add(chargeLed);

    const dockCapGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.022 * S],
        [0.072 * S, 0.030 * S],
        [0, 0.030 * S]
    ], 16);
    const dockCap = makeMesh('drone_dock_cap', dockCapGeo, matFrame);
    dockCap.position.set(0, L.hullY + 0.205 * S, 0.16 * S);
    chassisPivot.add(dockCap);
    dockCapGeo.dispose();

    const matEmblem = makeCanvasDecal('mat_drone_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V4', w * 0.5, h * 0.52, w * 0.60);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    mountSurfaceDecal('drone_dock_emblem', dockCap, matEmblem, [0.125 * S, 0.125 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: chassisPivot
    });

    const skidLen = L.skidFrontZ - L.skidRearZ;
    const skidMidZ = (L.skidFrontZ + L.skidRearZ) * 0.5;
    const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.skidH, skidLen, 0.012 * S, 2, 2.5));
    const skidPadGeo = makeRoundedBox(0.062 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.4);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skidRail = markNamedPart(makeMesh(`drone_landing_skid_${tag}`, skidRailGeo, matFrame));
        skidRail.position.set(sgn * L.skidHalfX, L.skidY, skidMidZ);
        chassisPivot.add(skidRail);

        for (const [endTag, endZ] of [['f', L.skidFrontZ - 0.05 * S], ['b', L.skidRearZ + 0.05 * S]]) {
            const pad = makeMesh(`drone_skid_pad_${tag}_${endTag}`, skidPadGeo, matRubber);
            pad.position.set(sgn * L.skidHalfX, 0.011 * S, endZ);
            chassisPivot.add(pad);
        }

        makeStrutBetween(
            `drone_skid_strut_${tag}_f`,
            [sgn * L.skidHalfX, L.skidY + 0.01 * S, L.skidFrontZ - 0.11 * S],
            [sgn * 0.21 * S, L.hullY - 0.10 * S, L.skidFrontZ - 0.06 * S],
            [0.019 * S, 0.022 * S],
            matFrame,
            { embed: 0.02 * S, parent: chassisPivot }
        );
        makeStrutBetween(
            `drone_skid_strut_${tag}_b`,
            [sgn * L.skidHalfX, L.skidY + 0.01 * S, L.skidRearZ + 0.12 * S],
            [sgn * 0.21 * S, L.hullY - 0.10 * S, L.skidRearZ + 0.14 * S],
            [0.019 * S, 0.022 * S],
            matFrame,
            { embed: 0.02 * S, parent: chassisPivot }
        );
    }
    skidRailGeo.dispose();
    skidPadGeo.dispose();

    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.195 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('thruster_fx_1', chassisPivot, [0.135 * S, L.hullY + 0.005 * S, -L.hullHalfL - 0.095 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_2', chassisPivot, [-0.135 * S, L.hullY + 0.005 * S, -L.hullHalfL - 0.095 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', chassisPivot, [0, L.hullY + 0.24 * S, 0.16 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisPivot, { name: 'col_drone_main', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_drone_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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