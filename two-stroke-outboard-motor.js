// Asset: two_stroke_outboard_motor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Two-stroke marine outboard motor on tubular transom service stand with spinning pitched propeller, articulated tiller, and optional portable 50:1 fuel tank.

export const meta = {
    id: 'two_stroke_outboard_motor',
    name: 'Two-Stroke Outboard Motor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'marine_propulsion'],
    sceneTags: ['outboard', 'motor', 'engine', 'two-stroke', 'marine', 'propeller', 'machinery', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'marine_blue', options: ['marine_blue', 'classic_red', 'workboat_gray'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasFuelTank: { type: 'boolean', group: 'structure', default: true },
        hasPropGuard: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marine Blue 25HP', values: { colorway: 'marine_blue', accentColor: '', bladeCount: 3, hasFuelTank: true, hasPropGuard: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Blade Sprint', values: { colorway: 'classic_red', accentColor: '', bladeCount: 2, hasFuelTank: false, hasPropGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Workboat Guarded 4-Blade', values: { colorway: 'workboat_gray', accentColor: '', bladeCount: 4, hasFuelTank: true, hasPropGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Dock Diagnostic', values: { colorway: 'marine_blue', accentColor: '#00E5FF', bladeCount: 3, hasFuelTank: true, hasPropGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Red Guarded', values: { colorway: 'classic_red', accentColor: '#FF9E2C', bladeCount: 4, hasFuelTank: false, hasPropGuard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['marine_bilge_pump_unit', 'portable_two_stroke_generator', 'boatyard_engine_hoist', 'dockside_fuel_dispenser'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['marine_blue', 'classic_red', 'workboat_gray'], 'marine_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 2, 4, 3);
    const hasFuelTank = options.hasFuelTank !== undefined ? Boolean(options.hasFuelTank) : true;
    const hasPropGuard = Boolean(options.hasPropGuard);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasFuelTank, hasPropGuard, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        marine_blue: { cowl: '#1F4B8F', lower: '#7B8794', accent: '#38BDF8', prop: '#C8D3DE', tank: '#C93B4B', stand: '#323842', glow: '#00E5FF' },
        classic_red: { cowl: '#B82936', lower: '#D6D9DE', accent: '#F4E8D1', prop: '#2B3038', tank: '#B82936', stand: '#3A404A', glow: '#FF9E2C' },
        workboat_gray: { cowl: '#4E5866', lower: '#3A414A', accent: '#EAB308', prop: '#B8C4D0', tank: '#D97706', stand: '#2B3038', glow: '#FACC15' }
    };
    const pal = PALETTES[colorway] || PALETTES.marine_blue;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        standW: 0.66 * S,
        standD: 0.62 * S,
        rRail: 0.018 * S,
        deckY: 0.068 * S,
        transomY: 0.86 * S,
        transomZ: 0.14 * S,
        transomH: 0.17 * S,
        transomD: 0.052 * S,
        kingpinZ: 0.025 * S,
        cowlBaseY: 0.94 * S,
        cowlH: 0.34 * S,
        cowlW: 0.31 * S,
        cowlD: 0.46 * S,
        cavPlateY: 0.38 * S,
        propY: 0.225 * S,
        propLocalZ: -0.175 * S,
        rProp: 0.122 * S,
        rGuard: 0.152 * S,
        skegBotY: 0.052 * S
    });

    const matCowl = makeMat('mat_ob_cowling', 'primary_surface', {
        color: pal.cowl, roughness: 0.28, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.18
    });
    const matLower = makeMat('mat_ob_lower_unit', 'secondary_trim', {
        color: pal.lower, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matProp = makeMat('mat_ob_propeller', 'metal_hardware', {
        color: pal.prop, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matSteel = makeMat('mat_ob_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_ob_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matStand = makeMat('mat_ob_stand', 'secondary_trim', {
        color: pal.stand, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.68
    });
    const matWood = makeMat('mat_ob_transom_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matRubber = makeMat('mat_ob_rubber', 'secondary_trim', {
        color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGrip = makeMat('mat_ob_grip', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matTank = makeMat('mat_ob_fuel_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.46, metalness: 0.04
    });
    const matKillRed = makeMat('mat_ob_kill_switch', 'cloth_accent', {
        color: '#DC2626', roughness: 0.36, metalness: 0.04
    });
    const matGlow = makeMat('mat_ob_status_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.marine_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ob_cowling) matByName.mat_ob_cowling.color.set(p.cowl);
        if (matByName.mat_ob_lower_unit) matByName.mat_ob_lower_unit.color.set(p.lower);
        if (matByName.mat_ob_propeller) matByName.mat_ob_propeller.color.set(p.prop);
        if (matByName.mat_ob_fuel_tank) matByName.mat_ob_fuel_tank.color.set(p.tank);
        if (matByName.mat_ob_stand) matByName.mat_ob_stand.color.set(p.stand);
        if (matByName.mat_ob_status_led) {
            matByName.mat_ob_status_led.color.set(g);
            setDayEmissive(matByName.mat_ob_status_led, g, 0.28);
            setNightEmissive(matByName.mat_ob_status_led, g, 1.55);
        }
    });

    // ---- 1. Tubular Marine Service Stand & Hardwood Transom Board (animGroup) ----
    const halfW = L.standW * 0.5;
    const halfD = L.standD * 0.5;
    const footGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.022 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            ft.position.set(sx * halfW, 0, sz * halfD);
            animGroup.add(ft);
        }
        makeStrutBetween(`stand_side_rail_${sx > 0 ? 'l' : 'r'}`, [sx * halfW, 0.042 * S, -halfD], [sx * halfW, 0.042 * S, halfD], L.rRail, matStand, { embed: 0.01 * S, parent: animGroup });
        makeStrutBetween(`stand_upright_front_${sx > 0 ? 'l' : 'r'}`, [sx * halfW, 0.042 * S, halfD * 0.85], [sx * (halfW * 0.84), L.transomY, L.transomZ], L.rRail * 0.92, matStand, { embed: 0.015 * S, parent: animGroup });
        makeStrutBetween(`stand_upright_rear_${sx > 0 ? 'l' : 'r'}`, [sx * halfW, 0.042 * S, -halfD * 0.85], [sx * (halfW * 0.84), L.transomY, L.transomZ], L.rRail * 0.92, matStand, { embed: 0.015 * S, parent: animGroup });
    }
    footGeo.dispose();
    makeStrutBetween('stand_cross_front', [-halfW, 0.042 * S, halfD], [halfW, 0.042 * S, halfD], L.rRail, matStand, { embed: 0.01 * S, parent: animGroup });
    makeStrutBetween('stand_cross_rear', [-halfW, 0.042 * S, -halfD], [halfW, 0.042 * S, -halfD], L.rRail, matStand, { embed: 0.01 * S, parent: animGroup });
    makeStrutBetween('stand_mid_brace', [-halfW * 0.90, 0.44 * S, 0.06 * S], [halfW * 0.90, 0.44 * S, 0.06 * S], L.rRail * 0.78, matStand, { embed: 0.012 * S, parent: animGroup });

    const standTray = markNamedPart(makeMesh('stand_base_tray', makeRoundedBox(L.standW * 0.92, 0.026 * S, L.standD * 0.82, 0.008 * S, 2, 2.5), matStand));
    standTray.position.set(0, L.deckY - 0.013 * S, 0);
    animGroup.add(standTray);

    const transomBoard = markNamedPart(makeMesh('stand_transom_plank', bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.96, L.transomH, L.transomD, 0.012 * S, 2, 2.4)), matWood));
    transomBoard.position.set(0, L.transomY, L.transomZ);
    animGroup.add(transomBoard);

    const boltHeadGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]], 6);
    boltHeadGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const b = makeMesh(`transom_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltHeadGeo, matSteel);
            b.position.set(sx * (halfW * 0.80), L.transomY + sy * 0.045 * S, L.transomZ + L.transomD * 0.5 + 0.002 * S);
            animGroup.add(b);
        }
    }
    boltHeadGeo.dispose();

    // ---- 2. Transom Clamp Saddle & Twin Thumb-Screw Clamps (animGroup) ----
    const clampTop = markNamedPart(makeMesh('transom_clamp_saddle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.13 * S, 0.012 * S, 2, 2.4)), matLower));
    clampTop.position.set(0, L.transomY + L.transomH * 0.5 + 0.012 * S, L.transomZ - 0.008 * S);
    animGroup.add(clampTop);

    const clampFrontPlate = makeMesh('transom_clamp_front', makeRoundedBox(0.17 * S, 0.15 * S, 0.026 * S, 0.008 * S, 2, 2.4), matLower);
    clampFrontPlate.position.set(0, L.transomY + 0.02 * S, L.transomZ + L.transomD * 0.5 + 0.014 * S);
    animGroup.add(clampFrontPlate);

    const clampRearPlate = makeMesh('transom_clamp_rear', makeRoundedBox(0.17 * S, 0.19 * S, 0.032 * S, 0.008 * S, 2, 2.4), matLower);
    clampRearPlate.position.set(0, L.transomY - 0.01 * S, L.transomZ - L.transomD * 0.5 - 0.016 * S);
    animGroup.add(clampRearPlate);

    const screwGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.068 * S], [0.017 * S, 0.068 * S], [0.017 * S, 0.088 * S], [0, 0.088 * S]], 10);
    screwGeo.rotateX(Math.PI * 0.5);
    const tBarGeo = makeRoundedBox(0.088 * S, 0.015 * S, 0.015 * S, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const sc = makeMesh(`clamp_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matSteel);
        sc.position.set(sx * 0.055 * S, L.transomY + 0.015 * S, L.transomZ + L.transomD * 0.5 + 0.016 * S);
        animGroup.add(sc);
        const tb = makeMesh(`clamp_tbar_${sx > 0 ? 'l' : 'r'}`, tBarGeo, matSteel);
        tb.position.set(sx * 0.055 * S, L.transomY + 0.015 * S, L.transomZ + L.transomD * 0.5 + 0.092 * S);
        tb.rotation.z = sx * 0.25;
        animGroup.add(tb);
    }
    screwGeo.dispose();
    tBarGeo.dispose();

    const swivelCollar = makeMesh('steering_swivel_collar', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.18 * S], [0, 0.18 * S]], 14), matLower);
    swivelCollar.position.set(0, L.transomY - 0.10 * S, L.kingpinZ);
    animGroup.add(swivelCollar);
    makeStrutBetween('clamp_to_swivel_bridge', [0, L.transomY, L.transomZ - 0.03 * S], [0, L.transomY, L.kingpinZ], 0.032 * S, matLower, { embed: 0.02 * S, parent: animGroup });

    // ---- 3. Articulated Steering Pivot (Entire Outboard Powerhead + Leg + Gearcase) ----
    const steeringPivot = markNamedPart(mountPivotAtLocal('steering_pivot', animGroup, [0, L.transomY, L.kingpinZ], {
        role: 'steering_swivel', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-38, 38] }
    }));
    const relY = (worldY) => worldY - L.transomY;

    // Lower Cowling Pan & Rubber Seal Gasket
    const cowlPan = markNamedPart(makeMesh('ob_cowl_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.cowlW * 0.96, 0.105 * S, L.cowlD * 0.94, 0.028 * S, 2, 2.4, 1.08)), matLower));
    cowlPan.position.set(0, relY(L.cowlBaseY + 0.045 * S), -0.025 * S);
    steeringPivot.add(cowlPan);

    const cowlGasket = makeMesh('ob_cowl_gasket', makeRoundedBox(L.cowlW * 0.99, 0.020 * S, L.cowlD * 0.97, 0.008 * S, 2, 2.4), matRubber);
    cowlGasket.position.set(0, relY(L.cowlBaseY + 0.102 * S), -0.025 * S);
    steeringPivot.add(cowlGasket);

    // Sculpted Lofted Upper Cowling Hood
    const cowlProfile = (rx, ry) => {
        const pts = [];
        const segs = 20;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * rx;
            const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.76) * ry;
            pts.push([sx, sy]);
        }
        return pts;
    };
    const cowlLoftGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, relY(L.cowlBaseY + 0.22 * S), -0.27 * S],
            [0, relY(L.cowlBaseY + 0.255 * S), -0.17 * S],
            [0, relY(L.cowlBaseY + 0.265 * S), -0.02 * S],
            [0, relY(L.cowlBaseY + 0.245 * S), 0.13 * S],
            [0, relY(L.cowlBaseY + 0.215 * S), 0.22 * S]
        ],
        [
            { t: 0.0, profile: cowlProfile(0.095 * S, 0.092 * S) },
            { t: 0.25, profile: cowlProfile(0.148 * S, 0.142 * S) },
            { t: 0.55, profile: cowlProfile(0.158 * S, 0.154 * S) },
            { t: 0.85, profile: cowlProfile(0.142 * S, 0.132 * S) },
            { t: 1.0, profile: cowlProfile(0.082 * S, 0.074 * S) }
        ],
        { tubularSeg: 20, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    ));
    const cowlHood = markNamedPart(makeMesh('ob_cowl_hood', cowlLoftGeo, matCowl));
    steeringPivot.add(cowlHood);

    // Top-Down Recessed Air Intake Scoop & Aft Carry Handle
    const topScoop = markNamedPart(makeMesh('ob_top_intake_scoop', makeRecessedPanel(0.17 * S, 0.042 * S, 0.19 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matRubber));
    topScoop.position.set(0, relY(L.cowlBaseY + 0.398 * S), -0.06 * S);
    steeringPivot.add(topScoop);

    const grabHandle = makeMesh('ob_cowl_grab_handle', makeRoundedBox(0.13 * S, 0.022 * S, 0.036 * S, 0.008 * S, 1, 2.5), matLower);
    grabHandle.position.set(0, relY(L.cowlBaseY + 0.405 * S), -0.175 * S);
    steeringPivot.add(grabHandle);

    // Side Graphics Decals ("25 HP · 2-STROKE")
    const matSideDecal = makeCanvasDecal('mat_ob_side_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = accentHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.05, h * 0.68);
        ctx2d.lineTo(w * 0.94, h * 0.36);
        ctx2d.lineTo(w * 0.96, h * 0.56);
        ctx2d.lineTo(w * 0.07, h * 0.84);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('25 HP', w * 0.50, h * 0.44, w * 0.82);
        ctx2d.fillStyle = '#0F172A';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('2-STROKE MARINE', w * 0.50, h * 0.72, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.32 });
    mountSurfaceDecal('ob_decal_port', cowlHood, matSideDecal, [0.30 * S, 0.14 * S], { face: '+x', offsetUV: [-0.01 * S, 0.01 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: steeringPivot });
    mountSurfaceDecal('ob_decal_stbd', cowlHood, matSideDecal, [0.30 * S, 0.14 * S], { face: '-x', offsetUV: [0.01 * S, 0.01 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: steeringPivot });

    // Front Diagnostic Tachometer Gauge (Circular Dial with clipCircle: true)
    const gaugeHousing = makeMesh('ob_front_gauge_bezel', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0.044 * S, 0.028 * S], [0, 0.028 * S]], 16), matSteel);
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(0, relY(L.cowlBaseY + 0.225 * S), 0.195 * S);
    steeringPivot.add(gaugeHousing);

    const matTachDecal = makeCanvasDecal('mat_ob_tach_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#E2E8F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#EF4444';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.92, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.78, w * 0.60);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('ob_tach_dial', gaugeHousing, matTachDecal, [0.078 * S, 0.078 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: steeringPivot });

    // Rear Cowling Latch & Oil-Mix Status LED Beacon
    const rearLatch = makeMesh('ob_rear_cowl_latch', makeRoundedBox(0.056 * S, 0.064 * S, 0.032 * S, 0.008 * S, 1, 2.4), matSteel);
    rearLatch.position.set(0, relY(L.cowlBaseY + 0.115 * S), -0.258 * S);
    steeringPivot.add(rearLatch);

    const ledCollar = makeMesh('ob_led_collar', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0, 0.016 * S]], 10), matRubber);
    ledCollar.rotation.x = -Math.PI * 0.5;
    ledCollar.position.set(0, relY(L.cowlBaseY + 0.22 * S), -0.258 * S);
    steeringPivot.add(ledCollar);

    const statusLed = markNamedPart(makeMesh('ob_status_beacon', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false));
    statusLed.position.set(0, relY(L.cowlBaseY + 0.22 * S), -0.274 * S);
    steeringPivot.add(statusLed);

    // Front Recoil Pull-Start Handle, Choke Knob & Port Fuel Quick-Disconnect
    const pullBezel = makeMesh('ob_pull_start_bezel', makeRecessedPanel(0.088 * S, 0.052 * S, 0.028 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }), matRubber);
    pullBezel.position.set(-0.075 * S, relY(L.cowlBaseY + 0.055 * S), 0.195 * S);
    steeringPivot.add(pullBezel);

    const pullHandle = markNamedPart(makeMesh('ob_pull_start_handle', makeRoundedBox(0.076 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.4), matGrip));
    pullHandle.position.set(-0.075 * S, relY(L.cowlBaseY + 0.055 * S), 0.214 * S);
    steeringPivot.add(pullHandle);

    const chokeKnob = makeMesh('ob_choke_knob', makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S], [0.017 * S, 0.020 * S], [0.017 * S, 0.032 * S], [0, 0.032 * S]], 10), matRubber);
    chokeKnob.rotation.x = Math.PI * 0.5;
    chokeKnob.position.set(0.045 * S, relY(L.cowlBaseY + 0.052 * S), 0.192 * S);
    steeringPivot.add(chokeKnob);

    const fuelPortPos = [0.135 * S, relY(L.cowlBaseY + 0.038 * S), 0.135 * S];
    const fuelConnector = markNamedPart(makeMesh('ob_fuel_quick_connect', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.011 * S, 0.022 * S], [0.011 * S, 0.042 * S], [0, 0.042 * S]], 10), matBrass));
    fuelConnector.rotation.z = -Math.PI * 0.5;
    fuelConnector.position.set(fuelPortPos[0], fuelPortPos[1], fuelPortPos[2]);
    steeringPivot.add(fuelConnector);

    // ---- 4. Articulated Tiller Steering Handle (tiller_pivot under steering_pivot) ----
    const tillerPivot = markNamedPart(mountPivotAtLocal('tiller_pivot', steeringPivot, [0.105 * S, relY(L.cowlBaseY + 0.018 * S), 0.165 * S], {
        role: 'tiller_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 12] }
    }));
    const tillerOffset = makeOffsetGroup(tillerPivot, 'tiller_rest_offset', [-0.14, 0.10, 0], [0, 0, 0]);
    const tillerBracket = makeMesh('tiller_hinge_bracket', makeRoundedBox(0.052 * S, 0.052 * S, 0.068 * S, 0.010 * S, 1, 2.4), matLower);
    tillerBracket.position.set(0, 0, 0.015 * S);
    tillerOffset.add(tillerBracket);

    const tillerArmGeo = makeTaperedTube([[0, 0, 0.03 * S], [0.015 * S, 0.012 * S, 0.16 * S], [0.026 * S, 0.020 * S, 0.30 * S]], [0.022 * S, 0.019 * S, 0.017 * S], 12, 10);
    tillerOffset.add(markNamedPart(makeMesh('tiller_arm', tillerArmGeo, matLower)));

    const throttleGripGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.025 * S, 0.018 * S], [0.023 * S, 0.145 * S], [0.020 * S, 0.162 * S], [0, 0.165 * S]], 14);
    throttleGripGeo.rotateX(Math.PI * 0.5);
    const throttleGrip = markNamedPart(makeMesh('tiller_throttle_grip', throttleGripGeo, matGrip));
    throttleGrip.position.set(0.026 * S, 0.020 * S, 0.295 * S);
    tillerOffset.add(throttleGrip);
    throttleGripGeo.dispose();

    const throttleCollar = makeMesh('tiller_throttle_collar', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.022 * S], [0, 0.022 * S]], 12), matSteel);
    throttleCollar.rotation.x = Math.PI * 0.5;
    throttleCollar.position.set(0.026 * S, 0.020 * S, 0.278 * S);
    tillerOffset.add(throttleCollar);

    const killBtn = makeMesh('tiller_kill_switch', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 10), matKillRed);
    killBtn.position.set(0.016 * S, 0.030 * S, 0.18 * S);
    tillerOffset.add(killBtn);

    // ---- 5. Starboard Gear Shift Lever (gear_lever_pivot under steering_pivot) ----
    const gearLeverPivot = markNamedPart(mountPivotAtLocal('gear_lever_pivot', steeringPivot, [-0.155 * S, relY(L.cowlBaseY + 0.042 * S), 0.04 * S], {
        role: 'shift_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const shiftArm = makeMesh('ob_shift_lever_arm', makeRoundedBox(0.018 * S, 0.024 * S, 0.115 * S, 0.005 * S, 1, 2.4), matSteel);
    shiftArm.position.set(-0.014 * S, 0, 0.048 * S);
    const shiftKnob = makeMesh('ob_shift_lever_knob', makeRoundedBox(0.032 * S, 0.036 * S, 0.042 * S, 0.010 * S, 1, 2.4), matGrip);
    shiftKnob.position.set(-0.020 * S, 0, 0.105 * S);
    gearLeverPivot.add(shiftArm, shiftKnob);

    // ---- 6. Hydrodynamic Driveshaft Leg, Cavitation Plate, Torpedo Gearcase & Skeg ----
    const legAirfoil = (halfWVal, halfZVal) => {
        const pts = [];
        const segs = 18;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const z = Math.cos(a) * halfZVal;
            const taper = z < 0 ? 0.65 + 0.35 * (1 + z / halfZVal) : 1.0;
            const x = Math.sin(a) * halfWVal * taper;
            pts.push([x, z]);
        }
        return pts;
    };
    const legGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [
            [0, relY(L.propY + 0.02 * S), -0.02 * S],
            [0, relY(L.cavPlateY), -0.02 * S],
            [0, relY(L.transomY - 0.14 * S), -0.025 * S],
            [0, relY(L.cowlBaseY + 0.02 * S), -0.025 * S]
        ],
        [
            { t: 0.0, profile: legAirfoil(0.036 * S, 0.095 * S) },
            { t: 0.25, profile: legAirfoil(0.044 * S, 0.110 * S) },
            { t: 0.68, profile: legAirfoil(0.056 * S, 0.125 * S) },
            { t: 1.0, profile: legAirfoil(0.072 * S, 0.145 * S) }
        ],
        { tubularSeg: 14, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    ));
    const driveshaftLeg = markNamedPart(makeMesh('ob_driveshaft_leg', legGeo, matLower));
    steeringPivot.add(driveshaftLeg);

    // Aft Exhaust Relief Port Housing on Midsection
    const exhaustPort = makeMesh('ob_exhaust_relief_port', makeRoundedBox(0.068 * S, 0.044 * S, 0.032 * S, 0.008 * S, 1, 2.4), matRubber);
    exhaustPort.position.set(0, relY(L.transomY - 0.12 * S), -0.148 * S);
    steeringPivot.add(exhaustPort);

    // Anti-Ventilation (Cavitation) Plate & Sacrificial Zinc Trim-Tab Fin
    const cavPlatePts = [
        [-0.072 * S, 0.115 * S], [0.072 * S, 0.115 * S],
        [0.128 * S, -0.065 * S], [0.115 * S, -0.185 * S],
        [-0.115 * S, -0.185 * S], [-0.128 * S, -0.065 * S]
    ];
    const cavPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cavPlatePts, 0.018 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 }));
    const cavPlate = markNamedPart(makeMesh('ob_cavitation_plate', cavPlateGeo, matLower));
    cavPlate.position.set(0, relY(L.cavPlateY), -0.01 * S);
    steeringPivot.add(cavPlate);
    cavPlateGeo.dispose();

    const trimTabFin = makeMesh('ob_trim_tab_anode', makeRoundedBox(0.014 * S, 0.044 * S, 0.046 * S, 0.004 * S, 1, 2.4), matSteel);
    trimTabFin.position.set(0, relY(L.cavPlateY - 0.028 * S), -0.155 * S);
    trimTabFin.rotation.y = 0.08;
    steeringPivot.add(trimTabFin);

    // Bullet Torpedo Lower Gearcase (Watertight Lathe along Z)
    const torpedoGeo = makeLatheProfile([
        [0, -0.145 * S], [0.042 * S, -0.145 * S], [0.048 * S, -0.095 * S],
        [0.056 * S, 0.0], [0.052 * S, 0.085 * S], [0.032 * S, 0.145 * S], [0, 0.168 * S]
    ], 18);
    torpedoGeo.rotateX(Math.PI * 0.5);
    const torpedoMesh = markNamedPart(makeMesh('ob_torpedo_gearcase', torpedoGeo, matLower));
    torpedoMesh.position.set(0, relY(L.propY), -0.015 * S);
    steeringPivot.add(torpedoMesh);
    torpedoGeo.dispose();

    // Water Intake Grilles on Torpedo Sides
    const intakeGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.068 * S, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const grille = makeMesh(`ob_water_intake_${sx > 0 ? 'l' : 'r'}`, intakeGeo, matRubber);
        grille.position.set(sx * 0.052 * S, relY(L.propY + 0.005 * S), 0.025 * S);
        steeringPivot.add(grille);
    }
    intakeGeo.dispose();

    // Hydrodynamic Skeg Fin Below Torpedo
    const skegPts = [
        [0.085 * S, 0.025 * S],
        [-0.085 * S, 0.025 * S],
        [-0.105 * S, -(L.propY - L.skegBotY)],
        [-0.025 * S, -(L.propY - L.skegBotY)],
        [0.065 * S, -0.055 * S]
    ];
    const skegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skegPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 }));
    const skegMesh = markNamedPart(makeMesh('ob_skeg_fin', skegGeo, matLower));
    skegMesh.position.set(0, relY(L.propY), -0.02 * S);
    steeringPivot.add(skegMesh);
    skegGeo.dispose();

    // ---- 7. Spinning Marine Propeller (rotor_pivot under steering_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', steeringPivot, [0, relY(L.propY), L.propLocalZ], {
        role: 'propeller_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 160, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const propHubGeo = makeLatheProfile([
        [0, -0.068 * S], [0.036 * S, -0.068 * S], [0.044 * S, -0.048 * S],
        [0.046 * S, 0.042 * S], [0.038 * S, 0.056 * S], [0, 0.056 * S]
    ], 16);
    propHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('prop_exhaust_hub', propHubGeo, matProp)));
    propHubGeo.dispose();

    const propNutGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.018 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]], 6);
    propNutGeo.rotateX(-Math.PI * 0.5);
    const propNut = makeMesh('prop_castle_nut', propNutGeo, matBrass);
    propNut.position.set(0, 0, -0.066 * S);
    rotorPivot.add(propNut);
    propNutGeo.dispose();

    // Helical Pitched Marine Propeller Blades
    const bladePts = [
        [-0.016 * S, 0.028 * S],
        [0.018 * S, 0.028 * S],
        [0.046 * S, 0.072 * S],
        [0.042 * S, 0.112 * S],
        [0.010 * S, L.rProp],
        [-0.024 * S, 0.108 * S],
        [-0.034 * S, 0.068 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.name = `prop_blade_mount_${i + 1}`;
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`prop_blade_${i + 1}`, bladeGeo, matProp);
        blade.rotation.y = 0.44;
        blade.position.set(0, 0, -0.004 * S);
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Optional Bolted Propeller Safety Ring Guard (hasPropGuard)
    if (hasPropGuard) {
        const guardRingGeo = new THREE.TorusGeometry(L.rGuard, 0.012 * S, 8, 28);
        const guardRing = markNamedPart(makeMesh('ob_prop_guard_ring', guardRingGeo, matSteel));
        guardRing.position.set(0, relY(L.propY), L.propLocalZ - 0.005 * S);
        steeringPivot.add(guardRing);
        guardRingGeo.dispose();

        makeStrutBetween('prop_guard_strut_top', [0, relY(L.propY + L.rGuard), L.propLocalZ - 0.005 * S], [0, relY(L.cavPlateY), L.propLocalZ + 0.015 * S], 0.011 * S, matSteel, { embed: 0.01 * S, parent: steeringPivot });
        makeStrutBetween('prop_guard_strut_bot', [0, relY(L.propY - L.rGuard), L.propLocalZ - 0.005 * S], [0, relY(L.skegBotY + 0.02 * S), -0.065 * S], 0.011 * S, matSteel, { embed: 0.012 * S, parent: steeringPivot });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`prop_guard_strut_${sx > 0 ? 'l' : 'r'}`, [sx * L.rGuard, relY(L.propY), L.propLocalZ - 0.005 * S], [sx * 0.044 * S, relY(L.propY), -0.055 * S], 0.010 * S, matSteel, { embed: 0.012 * S, parent: steeringPivot });
        }
    }

    // ---- 8. Optional Portable 2-Stroke Marine Fuel Tank & Primer Hose (hasFuelTank) ----
    if (hasFuelTank) {
        const tankX = 0.165 * S;
        const tankZ = -0.02 * S;
        const tankW = 0.24 * S;
        const tankH = 0.19 * S;
        const tankD = 0.34 * S;
        const tankBody = markNamedPart(makeMesh('ob_fuel_tank', bakeConvexEdgeHighlight(makeRoundedBox(tankW, tankH, tankD, 0.026 * S, 2, 2.4)), matTank));
        tankBody.position.set(tankX, L.deckY + tankH * 0.5, tankZ);
        animGroup.add(tankBody);

        const tankHandle = makeMesh('ob_fuel_tank_handle', makeRoundedBox(0.042 * S, 0.036 * S, 0.15 * S, 0.010 * S, 1, 2.4), matTank);
        tankHandle.position.set(tankX, L.deckY + tankH + 0.012 * S, tankZ - 0.03 * S);
        animGroup.add(tankHandle);

        const fuelCap = makeMesh('ob_fuel_tank_cap', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]], 12), matRubber);
        fuelCap.position.set(tankX + 0.02 * S, L.deckY + tankH - 0.004 * S, tankZ + 0.095 * S);
        animGroup.add(fuelCap);

        const matTankDecal = makeCanvasDecal('mat_ob_tank_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141820';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FACC15';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FACC15';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('2-STROKE', w * 0.5, h * 0.44, w * 0.84);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('50:1 FUEL MIX', w * 0.5, h * 0.78, w * 0.84);
        }, { width: 256, height: 128, roughness: 0.42 });
        mountSurfaceDecal('ob_tank_label', tankBody, matTankDecal, [0.16 * S, 0.08 * S], { face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup });

        const hosePts = [
            [tankX - 0.03 * S, L.deckY + tankH - 0.005 * S, tankZ + 0.085 * S],
            [tankX + 0.06 * S, L.deckY + tankH + 0.16 * S, tankZ + 0.14 * S],
            [0.24 * S, L.transomY - 0.24 * S, 0.15 * S],
            [0.21 * S, L.transomY - 0.02 * S, 0.17 * S],
            [fuelPortPos[0] + 0.038 * S, L.cowlBaseY + 0.038 * S, L.kingpinZ + fuelPortPos[2]]
        ];
        const fuelHose = markNamedPart(makeMesh('ob_fuel_hose', makeTaperedTube(hosePts, 0.009 * S, 18, 8), matRubber));
        animGroup.add(fuelHose);

        const primerBulb = makeMesh('ob_primer_bulb', makeLatheProfile([[0, -0.045 * S], [0.012 * S, -0.040 * S], [0.024 * S, -0.015 * S], [0.024 * S, 0.015 * S], [0.012 * S, 0.040 * S], [0, 0.045 * S]], 12), matGrip);
        primerBulb.position.set(0.24 * S, L.transomY - 0.24 * S, 0.15 * S);
        primerBulb.rotation.z = 0.15;
        animGroup.add(primerBulb);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', steeringPivot, [fuelPortPos[0] + 0.042 * S, fuelPortPos[1], fuelPortPos[2]], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', steeringPivot, [0, relY(L.transomY - 0.12 * S), -0.165 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', rotorPivot, [0, 0, -0.085 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([standTray, transomBoard], { name: 'col_service_stand', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cowlPan, cowlHood], { name: 'col_outboard_powerhead', type: 'box', parentNode: steeringPivot, layer: 'mechanism' });
    addAutoCollider([driveshaftLeg, torpedoMesh, skegMesh], { name: 'col_outboard_lower_unit', type: 'box', parentNode: steeringPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}