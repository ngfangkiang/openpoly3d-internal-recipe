// Asset: explosive_decoupler | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Stage-separation pyrotechnic decoupler ring with rotary locking collar & prismatic upper stage.

export const meta = {
    id: 'explosive_decoupler',
    name: 'Explosive Decoupler',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stage_separation'],
    sceneTags: ['space', 'rocket', 'decoupler', 'pyrotechnic', 'interstage', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_amber', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        hasBlastShields: { type: 'boolean', group: 'structure', default: true },
        sepAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Stage Ring', values: { colorway: 'orbital_white', accentColor: '', clampCount: 8, hasBlastShields: true, sepAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Bolt Collar', values: { colorway: 'stealth_titanium', accentColor: '', clampCount: 6, hasBlastShields: false, sepAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 10-Bolt Booster Ring', values: { colorway: 'hazard_amber', accentColor: '', clampCount: 10, hasBlastShields: true, sepAmount: 0.0, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Armed Separation', values: { colorway: 'orbital_white', accentColor: '#FF3B6B', clampCount: 8, hasBlastShields: true, sepAmount: 0.65, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Test Separation', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', clampCount: 10, hasBlastShields: false, sepAmount: 0.35, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cryogenic_fuel_tank', 'orbital_docking_port', 'rcs_thruster_pod', 'rocket_gimbal_engine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'stealth_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 6, 10, 8);
    const hasBlastShields = options.hasBlastShields !== undefined ? Boolean(options.hasBlastShields) : true;
    const sepAmount = clamp(options.sepAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasBlastShields, sepAmount, nightMode, scale: S });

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
        orbital_white: { primary: '#E4EAF0', frame: '#3A414A', rotor: '#D4A24C', rubber: '#262B33', brass: '#D8A24A', glow: '#FF9E2C' },
        hazard_amber: { primary: '#D8962C', frame: '#2E343D', rotor: '#B8C4D0', rubber: '#1F2329', brass: '#E2B45A', glow: '#FF3B6B' },
        stealth_titanium: { primary: '#4D5664', frame: '#2B313B', rotor: '#96A6B8', rubber: '#1C2026', brass: '#C89242', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: 0.72 * S,
        rInner: 0.48 * S,
        rMidWall: 0.56 * S,
        rGearOuter: 0.63 * S,
        rGearInner: 0.54 * S,
        rHub: 0.22 * S,
        lowerH: 0.28 * S,
        rotorY: 0.31 * S,
        rotorH: 0.09 * S,
        upperBaseY: 0.36 * S,
        upperH: 0.24 * S,
        maxSepLift: 0.34 * S,
        sepLift: sepAmount * 0.34 * S,
        coreY: 0.24 * S,
        clampCount,
        hasBlastShields
    });

    const matPrimary = makeMat('mat_dec_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.44,
        metalness: 0.14,
        hdrMetalness: 0.32,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dec_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_dec_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_dec_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_dec_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_dec_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dec_primary) matByName.mat_dec_primary.color.set(p.primary);
        if (matByName.mat_dec_frame) matByName.mat_dec_frame.color.set(p.frame);
        if (matByName.mat_dec_rotor) matByName.mat_dec_rotor.color.set(p.rotor);
        if (matByName.mat_dec_brass) matByName.mat_dec_brass.color.set(p.brass);
        if (matByName.mat_dec_rubber) matByName.mat_dec_rubber.color.set(p.rubber);
        if (matByName.mat_dec_glow) {
            matByName.mat_dec_glow.color.set(g);
            setDayEmissive(matByName.mat_dec_glow, g, 0.35);
            setNightEmissive(matByName.mat_dec_glow, g, 1.65);
        }
    });

    const latheSeg = lodSeg(32, 18);

    // 1. Lower Bulkhead Flange Ring (Watertight Closed Annular Profile)
    const lowerRingGeo = makeLatheProfile([
        [L.rInner, 0.025 * S],
        [L.rOuter + 0.04 * S, 0.025 * S],
        [L.rOuter + 0.04 * S, 0.085 * S],
        [L.rOuter, 0.105 * S],
        [L.rOuter, L.lowerH - 0.02 * S],
        [L.rOuter - 0.025 * S, L.lowerH],
        [L.rMidWall, L.lowerH],
        [L.rMidWall, L.lowerH - 0.055 * S],
        [L.rInner, L.lowerH - 0.055 * S],
        [L.rInner, 0.025 * S]
    ], latheSeg);
    const lowerRing = markNamedPart(makeMesh('decoupler_lower_ring', lowerRingGeo, matPrimary));
    animGroup.add(lowerRing);

    // Lower Vulcanized Isolation Gasket (Bottom Floor Contact Ring)
    const lowerGasketGeo = makeLatheProfile([
        [L.rInner + 0.02 * S, 0],
        [L.rOuter + 0.02 * S, 0],
        [L.rOuter + 0.02 * S, 0.032 * S],
        [L.rInner + 0.02 * S, 0.032 * S],
        [L.rInner + 0.02 * S, 0]
    ], latheSeg);
    const lowerGasket = makeMesh('decoupler_lower_gasket', lowerGasketGeo, matRubber);
    animGroup.add(lowerGasket);

    // 2. Central Inner Bulkhead Hub & Radial Structural Web (Top-Down & Back-3/4 Detail)
    const hubGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rHub, 0.04 * S],
        [L.rHub, 0.18 * S],
        [L.rHub * 0.86, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(20, 12));
    const coreHub = markNamedPart(makeMesh('decoupler_core_hub', hubGeo, matFrame));
    animGroup.add(coreHub);

    const webSpan = (L.rInner - L.rHub) + 0.06 * S;
    const webGeo = bakeConvexEdgeHighlight(makeRoundedBox(webSpan, 0.11 * S, 0.075 * S, 0.012 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`decoupler_inner_rib_${i + 1}`, webGeo, matFrame);
        const rMid = (L.rHub + L.rInner) * 0.5;
        rib.position.set(Math.cos(ang) * rMid, 0.13 * S, Math.sin(ang) * rMid);
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    webGeo.dispose();

    // 4 Spring Pusher Actuators seated on lower inner ledge
    const pusherGeo = makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.042 * S, 0.09 * S],
        [0.024 * S, 0.095 * S],
        [0.024 * S, 0.155 * S],
        [0.036 * S, 0.16 * S],
        [0.036 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rPush = L.rInner + 0.045 * S;
        const pusher = makeMesh(`decoupler_pusher_${i + 1}`, pusherGeo, matBrass);
        pusher.position.set(Math.cos(ang) * rPush, 0.175 * S, Math.sin(ang) * rPush);
        animGroup.add(pusher);
    }
    pusherGeo.dispose();

    // 3. Central Energy / Pyrotechnic Initiator Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const coreRingGeo = new THREE.TorusGeometry(L.rHub * 0.72, 0.018 * S, 8, 20);
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('decoupler_pyro_core_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    // Top-Down Circular Arming Dial Decal on Core Hub Cap
    const matDial = makeCanvasDecal('mat_dec_arming_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.75, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARMED', w * 0.5, h * 0.44, w * 0.62);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('PYRO-01', w * 0.5, h * 0.64, w * 0.60);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const dialDiam = L.rHub * 0.86 * 2 * 0.88;
    mountSurfaceDecal('decoupler_arming_dial', coreHub, matDial, [dialDiam, dialDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 4. Rotary Locking Collar Pivot (Continuous Y-Axis Rotary Mechanism, Radial AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rGearOuter, L.rGearInner, 0.44),
        L.rotorH,
        0.009 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('decoupler_locking_gear', cogGeo, matRotor)));
    cogGeo.dispose();

    const raceGeo = new THREE.TorusGeometry(L.rGearInner - 0.015 * S, 0.022 * S, 8, 24);
    raceGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(makeMesh('decoupler_bearing_race', raceGeo, matFrame));
    raceGeo.dispose();

    // 5. Prismatic Upper Stage Separation Ring (Zeroed Pivot + Offset Sink)
    const stageSepPivot = markNamedPart(mountPivotAtLocal('stage_sep_pivot', animGroup, [0, L.upperBaseY, 0], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxSepLift] },
        defaultOpenRatio: 0
    }));
    const stageSepOffset = makeOffsetGroup(stageSepPivot, 'stage_sep_offset', { rot: [0, 0, 0], pos: [0, L.sepLift, 0] });

    const upperRingGeo = makeLatheProfile([
        [L.rInner, 0],
        [L.rMidWall, 0],
        [L.rOuter - 0.02 * S, 0.025 * S],
        [L.rOuter, 0.045 * S],
        [L.rOuter, L.upperH - 0.065 * S],
        [L.rOuter + 0.035 * S, L.upperH - 0.05 * S],
        [L.rOuter + 0.035 * S, L.upperH],
        [L.rInner, L.upperH],
        [L.rInner, 0]
    ], latheSeg);
    const upperRing = markNamedPart(makeMesh('decoupler_upper_ring', upperRingGeo, matPrimary));
    stageSepOffset.add(upperRing);

    const upperGasketGeo = makeLatheProfile([
        [L.rInner + 0.015 * S, L.upperH - 0.008 * S],
        [L.rOuter + 0.015 * S, L.upperH - 0.008 * S],
        [L.rOuter + 0.015 * S, L.upperH + 0.024 * S],
        [L.rInner + 0.015 * S, L.upperH + 0.024 * S],
        [L.rInner + 0.015 * S, L.upperH - 0.008 * S]
    ], latheSeg);
    stageSepOffset.add(makeMesh('decoupler_upper_gasket', upperGasketGeo, matRubber));

    // 6. Radial Pyrotechnic Clamp Pods & Upper Shear Lugs
    const clampBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.19 * S, 0.115 * S, 0.016 * S, 2, 2.5));
    const pyroChargeGeo = makeLatheProfile([
        [0, 0],
        [0.032 * S, 0],
        [0.036 * S, 0.02 * S],
        [0.036 * S, 0.11 * S],
        [0.026 * S, 0.13 * S],
        [0, 0.13 * S]
    ], 10);
    const ledStripGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const shearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, 0.085 * S, 0.012 * S, 2, 2.5));

    for (let i = 0; i < L.clampCount; i++) {
        const ang = (i / L.clampCount) * Math.PI * 2 + Math.PI / L.clampCount;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rClamp = L.rOuter + 0.028 * S;

        const bracket = makeMesh(`decoupler_clamp_bracket_${i + 1}`, clampBracketGeo, matFrame);
        bracket.position.set(ca * rClamp, 0.175 * S, sa * rClamp);
        bracket.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bracket);

        const charge = makeMesh(`decoupler_pyro_charge_${i + 1}`, pyroChargeGeo, matBrass);
        charge.position.set(ca * (rClamp + 0.045 * S), 0.115 * S, sa * (rClamp + 0.045 * S));
        animGroup.add(charge);

        const led = makeMesh(`decoupler_clamp_led_${i + 1}`, ledStripGeo, matGlow, false);
        led.position.set(ca * (rClamp + 0.058 * S), 0.245 * S, sa * (rClamp + 0.058 * S));
        led.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(led);

        const lug = makeMesh(`decoupler_shear_lug_${i + 1}`, shearLugGeo, matFrame);
        lug.position.set(ca * (L.rOuter + 0.012 * S), 0.072 * S, sa * (L.rOuter + 0.012 * S));
        lug.rotation.y = -ang + Math.PI * 0.5;
        stageSepOffset.add(lug);
    }
    clampBracketGeo.dispose();
    pyroChargeGeo.dispose();
    ledStripGeo.dispose();
    shearLugGeo.dispose();

    // 7. Front Hazard Placard & Asymmetric Umbilical Control Box (Hero Focal Accent)
    const placard = markNamedPart(makeMesh(
        'decoupler_front_placard',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.15 * S, 0.055 * S, 0.010 * S, 2, 2.5)),
        matFrame
    ));
    placard.position.set(0, 0.165 * S, L.rOuter + 0.018 * S);
    animGroup.add(placard);

    const matHazard = makeCanvasDecal('mat_dec_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B830';
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + stripeW, 0);
            ctx2d.lineTo(sx + stripeW - 44, 44);
            ctx2d.lineTo(sx - 44, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXPLOSIVE SEP', w * 0.5, h * 0.58, w * 0.86);
        ctx2d.fillStyle = '#F2B830';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('CLEAR BLAST ZONE // STAGE II', w * 0.5, h * 0.84, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.42 });
    mountSurfaceDecal('decoupler_hazard_decal', placard, matHazard, [0.33 * S, 0.128 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Asymmetric Umbilical Junction Box (+X, slightly aft)
    const umbBox = markNamedPart(makeMesh(
        'decoupler_umbilical_box',
        makeRecessedPanel(0.14 * S, 0.21 * S, 0.22 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' }),
        matFrame
    ));
    umbBox.position.set(L.rOuter + 0.055 * S, 0.165 * S, -0.02 * S);
    animGroup.add(umbBox);

    // Status Beacon atop Umbilical Box
    const beaconBase = makeMesh(
        'decoupler_beacon_base',
        makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.026 * S], [0.032 * S, 0.04 * S], [0, 0.04 * S]], 10),
        matBrass
    );
    beaconBase.position.set(L.rOuter + 0.062 * S, 0.265 * S, -0.02 * S);
    const beaconDome = makeMesh('decoupler_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    beaconDome.position.set(L.rOuter + 0.062 * S, 0.312 * S, -0.02 * S);
    animGroup.add(beaconBase, beaconDome);

    // Twin Umbilical Propellant/Data Conduits curving into Lower Bulkhead
    for (const sz of [-1, 1]) {
        const conduitGeo = makeTaperedTube([
            [L.rOuter + 0.055 * S, 0.13 * S, -0.02 * S + sz * 0.055 * S],
            [L.rOuter + 0.125 * S, 0.11 * S, -0.02 * S + sz * 0.12 * S],
            [L.rOuter + 0.085 * S, 0.08 * S, -0.02 * S + sz * 0.19 * S],
            [L.rOuter - 0.015 * S, 0.08 * S, -0.02 * S + sz * 0.22 * S]
        ], 0.018 * S, 10, 8);
        animGroup.add(makeMesh(`decoupler_umbilical_conduit_${sz > 0 ? 'f' : 'b'}`, conduitGeo, matRubber));
    }

    // 8. Optional External Blast-Deflector Shields (Structure Knob Toggle)
    if (L.hasBlastShields) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.042 * S, 0.010 * S, 2, 2.5));
        const shieldAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (let i = 0; i < shieldAngles.length; i++) {
            const ang = shieldAngles[i];
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const rShield = L.rOuter + 0.115 * S;
            const shY = 0.28 * S;

            const shield = makeMesh(`decoupler_blast_shield_${i + 1}`, shieldGeo, matPrimary);
            shield.position.set(ca * rShield, shY, sa * rShield);
            shield.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(shield);

            const tangentX = -sa;
            const tangentZ = ca;
            for (const sgn of [-1, 1]) {
                const pHost = [
                    ca * (L.rOuter - 0.02 * S) + tangentX * (sgn * 0.095 * S),
                    0.18 * S,
                    sa * (L.rOuter - 0.02 * S) + tangentZ * (sgn * 0.095 * S)
                ];
                const pShield = [
                    ca * (rShield - 0.01 * S) + tangentX * (sgn * 0.095 * S),
                    shY - 0.01 * S,
                    sa * (rShield - 0.01 * S) + tangentZ * (sgn * 0.095 * S)
                ];
                makeStrutBetween(`decoupler_shield_strut_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, pHost, pShield, 0.018 * S, matFrame, {
                    embed: 0.018 * S,
                    parent: animGroup
                });
            }
        }
        shieldGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, 0, 0], [Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', stageSepOffset, [0, L.upperH + 0.024 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', corePivot, [0, 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });

    addAutoCollider(animGroup, { name: 'col_decoupler_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stageSepOffset, { name: 'col_decoupler_upper', type: 'box', parentNode: stageSepOffset, layer: 'mechanism' });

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