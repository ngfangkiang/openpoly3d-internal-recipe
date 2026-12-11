// Asset: outboard_boat_motor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Marine outboard motor on workshop transom stand with steerable swivel, spinning propeller, folding tiller, and optional prop guard + fuel tank.

export const meta = {
    id: 'outboard_boat_motor',
    name: 'Outboard Boat Motor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'marine_propulsion'],
    sceneTags: ['boat_motor', 'outboard', 'propeller', 'marine', 'engine', 'machinery', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marine_navy', options: ['marine_navy', 'rescue_red', 'outboard_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 3, max: 5, step: 1 },
        hasPropGuard: { type: 'boolean', group: 'structure', default: true },
        hasFuelTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marine Navy 150HP', values: { colorway: 'marine_navy', accentColor: '', bladeCount: 3, hasPropGuard: true, hasFuelTank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pearl Skiff', values: { colorway: 'outboard_pearl', accentColor: '', bladeCount: 3, hasPropGuard: false, hasFuelTank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue 5-Blade', values: { colorway: 'rescue_red', accentColor: '', bladeCount: 5, hasPropGuard: true, hasFuelTank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Dock Active', values: { colorway: 'marine_navy', accentColor: '#00E5FF', bladeCount: 4, hasPropGuard: true, hasFuelTank: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Prop Utility Rig', values: { colorway: 'rescue_red', accentColor: '#FF9E2C', bladeCount: 4, hasPropGuard: false, hasFuelTank: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['marine_bilge_pump', 'dockside_winch_hoist', 'portable_fuel_jerrycan', 'harbor_control_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeOffsetGroup, makeStrutBetween,
        mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marine_navy', 'rescue_red', 'outboard_pearl'], 'marine_navy');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 3, 5, 3);
    const hasPropGuard = options.hasPropGuard !== undefined ? Boolean(options.hasPropGuard) : true;
    const hasFuelTank = options.hasFuelTank !== undefined ? Boolean(options.hasFuelTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasPropGuard, hasFuelTank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marine_navy: { cowl: '#1F3B5C', trim: '#DCE4EC', leg: '#7B8796', prop: '#D4A24C', frame: '#343B46', tank: '#C93B4B', glow: '#00E5FF' },
        rescue_red: { cowl: '#C93B4B', trim: '#EEF5FB', leg: '#4A5260', prop: '#D4A24C', frame: '#2E343D', tank: '#D97724', glow: '#FF9E2C' },
        outboard_pearl: { cowl: '#E6EDF5', trim: '#2F6FD6', leg: '#56606E', prop: '#B8C4D0', frame: '#3A414A', tank: '#C93B4B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.marine_navy;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standHalfW: 0.44 * S,
        standLen: 0.86 * S,
        railY: 0.055 * S,
        transomY: 0.96 * S,
        transomZ: 0.08 * S,
        swivelY: 0.88 * S,
        swivelZ: -0.05 * S,
        legLocalZ: -0.09 * S,
        cowlBaseY: 0.24 * S,
        cowlTopY: 0.64 * S,
        cavPlateY: -0.36 * S,
        torpedoY: -0.58 * S,
        propZ: -0.27 * S,
        rTorpedo: 0.068 * S,
        rHub: 0.050 * S,
        rProp: 0.175 * S,
        rGuard: 0.195 * S,
        rDial: 0.058 * S,
        rGrip: 0.025 * S,
        rCap: 0.036 * S,
        tillerY: 0.21 * S,
        tillerZ: 0.14 * S,
        tankX: -0.17 * S,
        tankY: 0.195 * S,
        tankZ: 0.22 * S
    });

    const matCowl = makeMat('mat_motor_cowl', 'primary_surface', {
        color: pal.cowl, roughness: 0.26, metalness: 0.14,
        clearcoat: 0.45, clearcoatRoughness: 0.18,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_motor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.50
    });
    const matLeg = makeMat('mat_motor_leg', 'metal_hardware', {
        color: pal.leg, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matProp = makeMat('mat_motor_prop', 'metal_hardware', {
        color: pal.prop, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_motor_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.72
    });
    const matWood = makeMat('mat_transom_wood', 'wood_natural', {
        color: '#8F6038', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matRubber = makeMat('mat_motor_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_tiller_grip', 'secondary_trim', {
        color: '#1E2228', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTank = makeMat('mat_fuel_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.42, metalness: 0.04
    });
    const matKillRed = makeMat('mat_kill_switch', 'cloth_accent', {
        color: '#D9383A', roughness: 0.36, metalness: 0.06
    });
    const matGlow = makeMat('mat_motor_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSideBadge = makeCanvasDecal('mat_cowl_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.moveTo(20, h * 0.62);
        ctx2d.lineTo(w - 24, h * 0.28);
        ctx2d.lineTo(w - 16, h * 0.48);
        ctx2d.lineTo(28, h * 0.78);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(26, h * 0.78, w * 0.58, 12);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('150 HP', 36, h * 0.34, w - 72);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('MARINE V-DRIVE', 40, h * 0.62, w - 80);
    }, { width: 512, height: 256, roughness: 0.32 });

    const matTachDecal = makeCanvasDecal('mat_motor_tach', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#D9383A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, -0.35, 0.45); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.20); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', cx, cy + h * 0.24, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    const matFuelDecal = makeCanvasDecal('mat_fuel_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#191E26';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.strokeStyle = '#EEF5FB';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FUEL', cx, cy - 18, w * 0.58);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy + 28); ctx2d.lineTo(cx + 48, cy - 12); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marine_navy;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_motor_cowl) matByName.mat_motor_cowl.color.set(p.cowl);
        if (matByName.mat_motor_trim) matByName.mat_motor_trim.color.set(p.trim);
        if (matByName.mat_motor_leg) matByName.mat_motor_leg.color.set(p.leg);
        if (matByName.mat_motor_prop) matByName.mat_motor_prop.color.set(p.prop);
        if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
        if (matByName.mat_fuel_tank) matByName.mat_fuel_tank.color.set(p.tank);
        if (matByName.mat_motor_beacon) {
            matByName.mat_motor_beacon.color.set(g);
            setDayEmissive(matByName.mat_motor_beacon, g, 0.28);
            setNightEmissive(matByName.mat_motor_beacon, g, 1.55);
        }
        if (matByName.mat_motor_tach) {
            setDayEmissive(matByName.mat_motor_tach, g, 0.20);
            setNightEmissive(matByName.mat_motor_tach, g, 1.20);
        }
    });

    // ---- 1. Marine Workshop Transom Stand (Grounded Base) ----
    const standGroup = makeGroup('workshop_stand_group');
    animGroup.add(standGroup);

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.055 * S, L.standLen, 0.012 * S, 2, roleProfile.smoothness));
    const footGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeMesh(`stand_skid_rail_${tag}`, railGeo, matFrame);
        rail.position.set(sgn * L.standHalfW, L.railY, 0);
        standGroup.add(rail);

        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_rubber_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sgn * L.standHalfW, 0, sz * (L.standLen * 0.42));
            standGroup.add(foot);
        }

        makeStrutBetween(
            `stand_upright_front_${tag}`,
            [sgn * L.standHalfW, L.railY + 0.01 * S, 0.24 * S],
            [sgn * L.standHalfW, L.transomY + 0.02 * S, L.transomZ],
            [0.028 * S, 0.024 * S], matFrame, { embed: 0.022 * S, parent: standGroup }
        );
        makeStrutBetween(
            `stand_brace_rear_${tag}`,
            [sgn * L.standHalfW, L.railY + 0.01 * S, -0.34 * S],
            [sgn * L.standHalfW, L.transomY - 0.01 * S, L.transomZ],
            [0.024 * S, 0.022 * S], matFrame, { embed: 0.022 * S, parent: standGroup }
        );
    }
    railGeo.dispose();
    footGeo.dispose();

    const crossGeo = makeRoundedBox(L.standHalfW * 2.02, 0.046 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    const crossFront = makeMesh('stand_crossbar_front', crossGeo, matFrame);
    crossFront.position.set(0, L.railY + 0.015 * S, 0.34 * S);
    const crossRear = makeMesh('stand_crossbar_rear', crossGeo, matFrame);
    crossRear.position.set(0, L.railY + 0.015 * S, -0.34 * S);
    const crossMid = makeMesh('stand_crossbar_mid', crossGeo, matFrame);
    crossMid.position.set(0, L.railY + 0.015 * S, 0.08 * S);
    standGroup.add(crossFront, crossRear, crossMid);
    crossGeo.dispose();

    const trayPlate = markNamedPart(makeMesh(
        'stand_utility_tray',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standHalfW * 1.92, 0.026 * S, 0.32 * S, 0.008 * S, 1, 2.5)),
        matFrame
    ));
    trayPlate.position.set(0, L.railY + 0.040 * S, 0.21 * S);
    standGroup.add(trayPlate);

    const transomBoard = markNamedPart(makeMesh(
        'stand_transom_board',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standHalfW * 2.12, 0.18 * S, 0.068 * S, 0.012 * S, 2, 2.4)),
        matWood
    ));
    transomBoard.position.set(0, L.transomY, L.transomZ);
    standGroup.add(transomBoard);

    const bracketCapGeo = makeRoundedBox(0.082 * S, 0.20 * S, 0.088 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`stand_transom_cap_${sgn > 0 ? 'l' : 'r'}`, bracketCapGeo, matFrame);
        cap.position.set(sgn * L.standHalfW, L.transomY, L.transomZ);
        standGroup.add(cap);
    }
    bracketCapGeo.dispose();

    // ---- 2. Stationary Transom Clamp & Tilt Bracket ----
    const clampBridge = markNamedPart(makeMesh(
        'transom_clamp_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.065 * S, 0.17 * S, 0.014 * S, 2, 2.5)),
        matLeg
    ));
    clampBridge.position.set(0, L.transomY + 0.075 * S, L.transomZ - 0.02 * S);
    animGroup.add(clampBridge);

    const cheekGeo = makeRoundedBox(0.048 * S, 0.24 * S, 0.16 * S, 0.010 * S, 1, 2.5);
    const screwGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.08 * S], [0.024 * S, 0.08 * S], [0.024 * S, 0.105 * S], [0, 0.105 * S]], 10);
    screwGeo.rotateX(Math.PI * 0.5);
    const handleBarGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(`transom_clamp_cheek_${tag}`, cheekGeo, matLeg);
        cheek.position.set(sgn * 0.105 * S, L.transomY - 0.03 * S, L.transomZ + 0.025 * S);
        animGroup.add(cheek);

        const screw = makeMesh(`transom_clamp_screw_${tag}`, screwGeo, matBrass);
        screw.position.set(sgn * 0.105 * S, L.transomY - 0.055 * S, L.transomZ + 0.085 * S);
        animGroup.add(screw);

        const tbar = makeMesh(`transom_clamp_tbar_${tag}`, handleBarGeo, matBrass);
        tbar.position.set(sgn * 0.105 * S, L.transomY - 0.055 * S, L.transomZ + 0.185 * S);
        tbar.rotation.z = sgn * 0.28;
        animGroup.add(tbar);
    }
    cheekGeo.dispose();
    screwGeo.dispose();
    handleBarGeo.dispose();

    const tiltHub = makeMesh(
        'transom_tilt_hub',
        makeLatheProfile([[0, -0.13 * S], [0.032 * S, -0.13 * S], [0.032 * S, 0.13 * S], [0, 0.13 * S]], 12),
        matFrame
    );
    tiltHub.rotation.z = Math.PI * 0.5;
    tiltHub.position.set(0, L.transomY + 0.02 * S, L.swivelZ + 0.04 * S);
    animGroup.add(tiltHub);

    // ---- 3. Steerable Outboard Swivel Pivot (`turret_yaw_pivot`) ----
    const steerPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, L.swivelZ], {
        role: 'steering_swivel', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-32, 32] }
    }));

    // Vertical steering kingpin & yoke connecting into drive leg
    const swivelCol = makeMesh(
        'motor_swivel_tube',
        makeLatheProfile([[0, -0.14 * S], [0.046 * S, -0.14 * S], [0.052 * S, 0.12 * S], [0, 0.12 * S]], 14),
        matFrame
    );
    swivelCol.position.set(0, 0.02 * S, 0);
    steerPivot.add(swivelCol);

    const yokeUpper = makeMesh('motor_swivel_yoke_top', makeRoundedBox(0.11 * S, 0.065 * S, 0.14 * S, 0.014 * S, 1, 2.5), matFrame);
    yokeUpper.position.set(0, 0.10 * S, L.legLocalZ * 0.55);
    const yokeLower = makeMesh('motor_swivel_yoke_bot', makeRoundedBox(0.095 * S, 0.055 * S, 0.13 * S, 0.012 * S, 1, 2.5), matFrame);
    yokeLower.position.set(0, -0.09 * S, L.legLocalZ * 0.55);
    steerPivot.add(yokeUpper, yokeLower);

    // ---- 4. Sculpted Mid-Section Drive Shaft Housing (Leg) ----
    const legGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, L.torpedoY + 0.02 * S, L.legLocalZ],
            [0, L.cavPlateY, L.legLocalZ],
            [0, -0.08 * S, L.legLocalZ],
            [0, L.cowlBaseY + 0.04 * S, L.legLocalZ]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.052 * S, scaleY: 0.105 * S },
            { t: 0.30, profile: 'd_trim', scaleX: 0.058 * S, scaleY: 0.118 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.072 * S, scaleY: 0.135 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.092 * S, scaleY: 0.155 * S }
        ],
        { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true }
    ));
    const driveLeg = markNamedPart(makeMesh('motor_drive_leg', legGeo, matLeg));
    steerPivot.add(driveLeg);

    // Exhaust relief port & water telltale outlet on rear of drive leg
    const exhaustPort = makeMesh(
        'motor_exhaust_relief',
        makeRecessedPanel(0.078 * S, 0.052 * S, 0.032 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    );
    exhaustPort.position.set(0, 0.04 * S, L.legLocalZ - 0.125 * S);
    steerPivot.add(exhaustPort);

    const telltaleNozzle = makeMesh(
        'motor_cooling_port',
        makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0.010 * S, 0.038 * S], [0, 0.038 * S]], 10),
        matBrass
    );
    telltaleNozzle.rotation.x = -Math.PI * 0.5;
    telltaleNozzle.position.set(0.055 * S, 0.12 * S, L.legLocalZ - 0.12 * S);
    steerPivot.add(telltaleNozzle);

    // ---- 5. Upper Powerhead Cowling (Hero Volume) ----
    const lowerPan = markNamedPart(makeMesh(
        'motor_cowl_lower_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.48 * S, 0.038 * S, 2, 2.35, 1.08)),
        matFrame
    ));
    lowerPan.position.set(0, L.cowlBaseY, L.legLocalZ + 0.01 * S);
    steerPivot.add(lowerPan);

    const cowlGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, L.cowlBaseY + 0.20 * S, L.legLocalZ - 0.29 * S],
            [0, L.cowlBaseY + 0.21 * S, L.legLocalZ - 0.14 * S],
            [0, L.cowlBaseY + 0.22 * S, L.legLocalZ + 0.08 * S],
            [0, L.cowlBaseY + 0.18 * S, L.legLocalZ + 0.26 * S]
        ],
        [
            { t: 0.0, profile: 'rect', scaleX: 0.135 * S, scaleY: 0.155 * S },
            { t: 0.34, profile: 'rect', scaleX: 0.175 * S, scaleY: 0.195 * S },
            { t: 0.72, profile: 'rect', scaleX: 0.168 * S, scaleY: 0.190 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.122 * S, scaleY: 0.142 * S }
        ],
        { tubularSeg: 18, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    const cowling = markNamedPart(makeMesh('motor_upper_cowling', cowlGeo, matCowl));
    steerPivot.add(cowling);

    // Recessed top air-intake scoop on cowling crown
    const topIntake = markNamedPart(makeMesh(
        'motor_top_intake_scoop',
        makeRecessedPanel(0.18 * S, 0.042 * S, 0.24 * S, 0.022 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' }),
        matFrame
    ));
    topIntake.position.set(0, L.cowlTopY - 0.005 * S, L.legLocalZ - 0.06 * S);
    steerPivot.add(topIntake);

    // Louver slats inside top intake
    const louverGeo = makeRoundedBox(0.13 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`motor_intake_slat_${i + 1}`, louverGeo, matTrim);
        slat.position.set(0, L.cowlTopY + 0.004 * S, L.legLocalZ - 0.125 * S + i * 0.042 * S);
        slat.rotation.x = 0.22;
        steerPivot.add(slat);
    }
    louverGeo.dispose();

    // Cowling decorative accent band & rear latch clasp (back-3/4 detail)
    const trimBelt = makeMesh(
        'motor_cowl_trim_band',
        makeRoundedBox(0.352 * S, 0.028 * S, 0.50 * S, 0.012 * S, 2, 2.4),
        matTrim
    );
    trimBelt.position.set(0, L.cowlBaseY + 0.058 * S, L.legLocalZ + 0.005 * S);
    steerPivot.add(trimBelt);

    const rearLatch = makeMesh(
        'motor_cowl_rear_latch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.008 * S, 1, 2.5)),
        matBrass
    );
    rearLatch.position.set(0, L.cowlBaseY + 0.06 * S, L.legLocalZ - 0.275 * S);
    steerPivot.add(rearLatch);

    const grabHandle = makeMesh(
        'motor_cowl_rear_handle',
        makeTaperedTube(
            [
                [-0.085 * S, L.cowlBaseY + 0.28 * S, L.legLocalZ - 0.26 * S],
                [-0.085 * S, L.cowlBaseY + 0.30 * S, L.legLocalZ - 0.32 * S],
                [0.085 * S, L.cowlBaseY + 0.30 * S, L.legLocalZ - 0.32 * S],
                [0.085 * S, L.cowlBaseY + 0.28 * S, L.legLocalZ - 0.26 * S]
            ],
            0.014 * S, 14, 10
        ),
        matFrame
    );
    steerPivot.add(grabHandle);

    // Side decals on +X and -X cowling flanks
    mountSurfaceDecal('motor_badge_l', cowling, matSideBadge, [0.28 * S, 0.14 * S], {
        face: '+x', offsetUV: [0.02 * S, 0.01 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: steerPivot
    });
    mountSurfaceDecal('motor_badge_r', cowling, matSideBadge, [0.28 * S, 0.14 * S], {
        face: '-x', offsetUV: [-0.02 * S, 0.01 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: steerPivot
    });

    // Front-upper circular tachometer dial + pull-start recoil handle + status LED beacon
    const tachPod = makeMesh(
        'motor_tach_bezel',
        makeLatheProfile([[0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.036 * S], [L.rDial * 0.96, 0.044 * S], [0, 0.044 * S]], 16),
        matBrass
    );
    tachPod.rotation.x = Math.PI * 0.5;
    tachPod.position.set(-0.072 * S, L.cowlBaseY + 0.23 * S, L.legLocalZ + 0.235 * S);
    steerPivot.add(tachPod);

    mountSurfaceDecal('motor_tach_dial', tachPod, matTachDecal, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: steerPivot
    });

    const pullGrip = makeMesh(
        'motor_pull_start_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.028 * S, 0.009 * S, 1, 2.5)),
        matRubber
    );
    pullGrip.position.set(0.068 * S, L.cowlBaseY + 0.22 * S, L.legLocalZ + 0.268 * S);
    const pullStem = makeMesh('motor_pull_start_stem', makeRoundedBox(0.024 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.5), matFrame);
    pullStem.position.set(0.068 * S, L.cowlBaseY + 0.22 * S, L.legLocalZ + 0.242 * S);
    steerPivot.add(pullGrip, pullStem);

    const beaconBase = makeMesh(
        'motor_beacon_collar',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.018 * S], [0, 0.018 * S]], 12),
        matFrame
    );
    beaconBase.position.set(0, L.cowlTopY - 0.015 * S, L.legLocalZ + 0.14 * S);
    const beaconLens = makeMesh('motor_status_led', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0, L.cowlTopY + 0.005 * S, L.legLocalZ + 0.14 * S);
    steerPivot.add(beaconBase, beaconLens);

    // Starboard asymmetric gearshift lever (F-N-R) & fuel quick-connect port
    const shiftKnob = makeMesh('motor_gearshift_lever', makeRoundedBox(0.032 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.5), matRubber);
    shiftKnob.position.set(-0.175 * S, L.cowlBaseY + 0.01 * S, L.legLocalZ + 0.06 * S);
    const shiftArm = makeMesh('motor_gearshift_arm', makeRoundedBox(0.045 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
    shiftArm.position.set(-0.155 * S, L.cowlBaseY + 0.01 * S, L.legLocalZ + 0.03 * S);
    steerPivot.add(shiftKnob, shiftArm);

    const fuelPortFitting = makeMesh(
        'motor_fuel_inlet_fitting',
        makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.015 * S, 0.024 * S], [0.015 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matBrass
    );
    fuelPortFitting.rotation.z = Math.PI * 0.5;
    fuelPortFitting.position.set(-0.152 * S, L.cowlBaseY - 0.015 * S, L.legLocalZ + 0.155 * S);
    steerPivot.add(fuelPortFitting);

    // ---- 6. Anti-Cavitation Plate, Lower Gearcase Torpedo & Skeg ----
    const cavPlate = markNamedPart(makeMesh(
        'motor_cavitation_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.36 * S, 0.008 * S, 2, 2.5)),
        matLeg
    ));
    cavPlate.position.set(0, L.cavPlateY, L.legLocalZ - 0.06 * S);
    steerPivot.add(cavPlate);

    const trimTabFin = makeMesh(
        'motor_anode_trim_tab',
        makeBeveledExtrude([[0, 0], [0.055 * S, 0], [0.036 * S, -0.048 * S], [0.012 * S, -0.048 * S]], 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }),
        matFrame
    );
    trimTabFin.position.set(0, L.cavPlateY - 0.005 * S, L.legLocalZ - 0.21 * S);
    steerPivot.add(trimTabFin);

    const torpedoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.17 * S],
        [L.rTorpedo * 0.78, -0.17 * S],
        [L.rTorpedo * 0.96, -0.11 * S],
        [L.rTorpedo, 0.02 * S],
        [L.rTorpedo * 0.78, 0.12 * S],
        [L.rTorpedo * 0.36, 0.175 * S],
        [0, 0.195 * S]
    ], 16));
    torpedoGeo.rotateX(Math.PI * 0.5);
    const torpedo = markNamedPart(makeMesh('motor_gearcase_torpedo', torpedoGeo, matLeg));
    torpedo.position.set(0, L.torpedoY, L.legLocalZ);
    steerPivot.add(torpedo);

    const skegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [
            [-0.14 * S, 0.02 * S],
            [0.08 * S, 0.02 * S],
            [-0.02 * S, -0.20 * S],
            [-0.15 * S, -0.20 * S]
        ],
        0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
    ));
    const skegFin = markNamedPart(makeMesh('motor_skeg_fin', skegGeo, matLeg));
    skegFin.position.set(0, L.torpedoY - 0.01 * S, L.legLocalZ);
    steerPivot.add(skegFin);

    // ---- 7. Spinning Propeller (`rotor_pivot`, radial_z AO, centered at [0,0,0]) ----
    const propPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', steerPivot, [0, L.torpedoY, L.propZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.068 * S],
        [L.rHub * 0.84, -0.068 * S],
        [L.rHub, -0.042 * S],
        [L.rHub * 1.04, 0.056 * S],
        [0, 0.056 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    propPivot.add(markNamedPart(makeMesh('motor_prop_hub', hubGeo, matProp)));
    hubGeo.dispose();

    const spinnerConeGeo = makeLatheProfile([
        [0, -0.105 * S],
        [L.rHub * 0.42, -0.085 * S],
        [L.rHub * 0.70, -0.058 * S],
        [0, -0.058 * S]
    ], 12);
    spinnerConeGeo.rotateX(Math.PI * 0.5);
    propPivot.add(makeMesh('motor_prop_spinner_nut', spinnerConeGeo, matBrass));
    spinnerConeGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [
            [-0.018 * S, 0.026 * S],
            [0.018 * S, 0.026 * S],
            [0.048 * S, L.rProp * 0.56],
            [0.038 * S, L.rProp * 0.90],
            [0.0, L.rProp],
            [-0.036 * S, L.rProp * 0.86],
            [-0.044 * S, L.rProp * 0.52]
        ],
        0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHolder = makeGroup(`prop_blade_holder_${b + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`motor_prop_blade_${b + 1}`, bladeGeo, matProp);
        blade.rotation.y = 0.48;
        bladeHolder.add(blade);
        propPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Optional Heavy-Duty Propeller Safety Guard Ring
    if (hasPropGuard) {
        const guardGroup = makeGroup('motor_prop_guard_group');
        guardGroup.position.set(0, L.torpedoY, L.propZ);
        steerPivot.add(guardGroup);

        const shroudGeo = makeLatheProfile([
            [L.rGuard - 0.014 * S, -0.052 * S],
            [L.rGuard, -0.052 * S],
            [L.rGuard, 0.052 * S],
            [L.rGuard - 0.014 * S, 0.052 * S],
            [L.rGuard - 0.014 * S, -0.052 * S]
        ], 24);
        shroudGeo.rotateX(Math.PI * 0.5);
        guardGroup.add(markNamedPart(makeMesh('motor_prop_guard_ring', shroudGeo, matTrim)));
        shroudGeo.dispose();

        const topMount = makeMesh('motor_guard_top_bracket', makeRoundedBox(0.058 * S, 0.048 * S, 0.092 * S, 0.008 * S, 1, 2.5), matFrame);
        topMount.position.set(0, L.rGuard + 0.012 * S, 0.01 * S);
        const botMount = makeMesh('motor_guard_bot_bracket', makeRoundedBox(0.042 * S, 0.042 * S, 0.095 * S, 0.008 * S, 1, 2.5), matFrame);
        botMount.position.set(0, -L.rGuard - 0.004 * S, 0.045 * S);
        guardGroup.add(topMount, botMount);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `motor_guard_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.rTorpedo * 0.65, 0, 0.14 * S],
                [sgn * (L.rGuard - 0.008 * S), 0, 0.03 * S],
                [0.012 * S, 0.011 * S], matFrame, { embed: 0.015 * S, parent: guardGroup }
            );
        }
    }

    // ---- 8. Folding Tiller Handle & Twist-Grip Throttle (`tiller_pivot`) ----
    const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', steerPivot, [0.13 * S, L.tillerY, L.tillerZ], {
        role: 'tiller_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 10] }
    }));
    const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_offset', { rot: [-0.05, 0.14, 0] });

    const tillerKnuckle = makeMesh('tiller_hinge_knuckle', makeRoundedBox(0.068 * S, 0.064 * S, 0.082 * S, 0.012 * S, 1, 2.5), matFrame);
    tillerKnuckle.position.set(0, 0, -0.01 * S);
    tillerOffset.add(tillerKnuckle);

    const tillerShaft = markNamedPart(makeMesh(
        'tiller_control_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.30 * S, 0.014 * S, 2, 2.5)),
        matLeg
    ));
    tillerShaft.position.set(0, 0, 0.15 * S);
    tillerOffset.add(tillerShaft);

    const gripGeo = makeLatheProfile([
        [0, 0],
        [L.rGrip * 1.12, 0],
        [L.rGrip, 0.025 * S],
        [L.rGrip * 1.06, 0.12 * S],
        [L.rGrip * 0.94, 0.185 * S],
        [0, 0.195 * S]
    ], 14);
    gripGeo.rotateX(Math.PI * 0.5);
    const twistGrip = markNamedPart(makeMesh('tiller_twist_grip', gripGeo, matGrip));
    twistGrip.position.set(0, 0, 0.285 * S);
    tillerOffset.add(twistGrip);
    gripGeo.dispose();

    const killBtn = makeMesh('tiller_kill_button', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.022 * S]], 10), matKillRed);
    killBtn.position.set(0, 0.022 * S, 0.255 * S);
    tillerOffset.add(killBtn);

    // ---- 9. Optional Portable Marine Fuel Tank & Braided Hose (Asymmetric Hero Accent) ----
    let tankGroup = null;
    if (hasFuelTank) {
        tankGroup = makeGroup('portable_fuel_tank_group');
        animGroup.add(tankGroup);

        const tankBody = markNamedPart(makeMesh(
            'fuel_tank_body',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.19 * S, 0.22 * S, 0.028 * S, 2, 2.35)),
            matTank
        ));
        tankBody.position.set(L.tankX, L.tankY, L.tankZ);
        tankGroup.add(tankBody);

        const ribGeo = makeRoundedBox(0.332 * S, 0.018 * S, 0.232 * S, 0.006 * S, 1, 2.5);
        for (const ry of [-0.042 * S, 0.042 * S]) {
            const rib = makeMesh(`fuel_tank_rib_${ry > 0 ? 'top' : 'bot'}`, ribGeo, matTank);
            rib.position.set(L.tankX, L.tankY + ry, L.tankZ);
            tankGroup.add(rib);
        }
        ribGeo.dispose();

        const tankHandle = makeMesh(
            'fuel_tank_handle',
            makeTaperedTube(
                [
                    [L.tankX - 0.075 * S, L.tankY + 0.088 * S, L.tankZ],
                    [L.tankX - 0.075 * S, L.tankY + 0.135 * S, L.tankZ],
                    [L.tankX + 0.075 * S, L.tankY + 0.135 * S, L.tankZ],
                    [L.tankX + 0.075 * S, L.tankY + 0.088 * S, L.tankZ]
                ],
                0.014 * S, 14, 10
            ),
            matFrame
        );
        tankGroup.add(tankHandle);

        const fuelCap = makeMesh(
            'fuel_tank_cap',
            makeLatheProfile([[0, 0], [L.rCap, 0], [L.rCap, 0.032 * S], [L.rCap * 0.88, 0.038 * S], [0, 0.038 * S]], 14),
            matFrame
        );
        fuelCap.position.set(L.tankX + 0.095 * S, L.tankY + 0.090 * S, L.tankZ + 0.045 * S);
        tankGroup.add(fuelCap);

        mountSurfaceDecal('fuel_tank_gauge', fuelCap, matFuelDecal, [L.rCap * 1.56, L.rCap * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: tankGroup
        });

        // Curved braided rubber fuel hose + inline primer bulb connecting tank to motor fuel port
        const hosePoints = [
            [L.tankX - 0.095 * S, L.tankY + 0.092 * S, L.tankZ - 0.04 * S],
            [L.tankX - 0.16 * S, L.tankY + 0.28 * S, L.tankZ - 0.08 * S],
            [L.tankX - 0.14 * S, L.tankY + 0.62 * S, L.transomZ + 0.02 * S],
            [-0.22 * S, L.swivelY + L.cowlBaseY - 0.04 * S, L.swivelZ + L.legLocalZ + 0.14 * S],
            [-0.175 * S, L.swivelY + L.cowlBaseY - 0.015 * S, L.swivelZ + L.legLocalZ + 0.155 * S]
        ];
        const fuelHose = markNamedPart(makeMesh('fuel_supply_hose', makeTaperedTube(hosePoints, 0.011 * S, 20, 8), matRubber));
        tankGroup.add(fuelHose);

        const primerBulb = makeMesh(
            'fuel_primer_bulb',
            makeLatheProfile([[0, -0.045 * S], [0.014 * S, -0.042 * S], [0.026 * S, 0], [0.014 * S, 0.042 * S], [0, 0.045 * S]], 12),
            matRubber
        );
        primerBulb.position.set(L.tankX - 0.15 * S, L.tankY + 0.44 * S, L.tankZ - 0.04 * S);
        primerBulb.rotation.x = 0.22;
        tankGroup.add(primerBulb);
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('port_a', steerPivot, [-0.195 * S, L.cowlBaseY - 0.015 * S, L.legLocalZ + 0.155 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', steerPivot, [0.055 * S, 0.12 * S, L.legLocalZ - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', propPivot, [0, 0, -0.11 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(standGroup, { name: 'col_stand_frame', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cowling, driveLeg, cavPlate, torpedo], { name: 'col_motor_assembly', type: 'box', parentNode: steerPivot, layer: 'mechanism' });
    addAutoCollider(propPivot, { name: 'col_propeller_rotor', type: 'sphere', parentNode: propPivot, layer: 'mechanism' });
    if (tankGroup) {
        addAutoCollider(tankGroup, { name: 'col_fuel_tank', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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