// Asset: orbital_warp_gate | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (dual counter-rotating rings + energy core)
// Scale: 1.0 (~5.2m tall stylized orbital warp gate with stepped dais, dynamic chevrons & telemetry console)

export const meta = {
    id: 'orbital_warp_gate',
    name: 'Orbital Warp Gate',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'warp_portal', 'pipe_ports'],
    sceneTags: ['warp_gate', 'portal', 'stargate', 'sci_fi', 'space', 'ring', 'machinery', 'teleporter'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'obsidian_gold', 'vanguard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chevronCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        hasPortalVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titanium Active',
            values: { colorway: 'orbital_titanium', accentColor: '', chevronCount: 6, hasControlConsole: true, hasPortalVortex: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant 4-Chevron Relay',
            values: { colorway: 'vanguard_cobalt', accentColor: '', chevronCount: 4, hasControlConsole: false, hasPortalVortex: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign 8-Chevron Gate',
            values: { colorway: 'obsidian_gold', accentColor: '', chevronCount: 8, hasControlConsole: true, hasPortalVortex: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Singularity Lock',
            values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', chevronCount: 6, hasControlConsole: true, hasPortalVortex: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare 8-Chevron Ring',
            values: { colorway: 'obsidian_gold', accentColor: '#FF3B6B', chevronCount: 8, hasControlConsole: false, hasPortalVortex: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_supply_drone', 'starport_fuel_conduit', 'cryo_stasis_pod', 'deep_space_comms_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeShockwaveRingGeo, makeVfxAlphaGradient,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'obsidian_gold', 'vanguard_cobalt'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chevronCount = clampInt(options.chevronCount, 4, 8, 6);
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const hasPortalVortex = options.hasPortalVortex !== undefined ? Boolean(options.hasPortalVortex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chevronCount, hasControlConsole, hasPortalVortex, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_titanium: { armor: '#B8C4D0', frame: '#3A414A', ringOuter: '#D4A24C', ringInner: '#DCE4EC', base: '#2B313B', glow: '#00E5FF', portal: '#1A75FF' },
        obsidian_gold: { armor: '#343A46', frame: '#22262E', ringOuter: '#D4A24C', ringInner: '#F0C86E', base: '#1E222A', glow: '#FF9E2C', portal: '#FF3B6B' },
        vanguard_cobalt: { armor: '#2F6FD6', frame: '#2E3542', ringOuter: '#B8C4D0', ringInner: '#E2EBF5', base: '#252B36', glow: '#00E5FF', portal: '#38B6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);
    const portalHex = resolveHex(accentColor, pal.portal);

    const L = strictLayout({
        S,
        chevronCount,
        hasControlConsole,
        hasPortalVortex,
        baseW: 5.40 * S,
        baseD: 3.10 * S,
        baseTier1H: 0.20 * S,
        baseTier2H: 0.16 * S,
        daisTopY: 0.36 * S,
        ringCenterY: 2.66 * S,
        rStatorOuter: 2.26 * S,
        rStatorInner: 1.84 * S,
        statorDepth: 0.52 * S,
        rOuterRingOut: 1.81 * S,
        rOuterRingIn: 1.55 * S,
        outerRingDepth: 0.28 * S,
        rInnerRingOut: 1.51 * S,
        rInnerRingIn: 1.32 * S,
        innerRingDepth: 0.18 * S,
        rPortal: 1.30 * S,
        pylonX: 2.16 * S,
        pylonH: 2.48 * S,
        portY: 1.24 * S
    });

    const matBase = makeMat('mat_gate_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matArmor = makeMat('mat_gate_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_gate_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.48, hdrMetalness: 0.78, microKind: 'carbon_weave'
    });
    const matRingOuter = makeMat('mat_gate_ring_outer', 'metal_hardware', {
        color: pal.ringOuter, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matRingInner = makeMat('mat_gate_ring_inner', 'metal_hardware', {
        color: pal.ringInner, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matHardware = makeMat('mat_gate_hardware', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });

    const vortexTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 42,
        colorRamp: ['#061A3A', portalHex, glowHex, '#E8FBFF']
    });
    const matPortal = makeMat('mat_gate_portal', 'emissive_core', {
        color: portalHex, map: vortexTex, roughness: 0.12, metalness: 0.05,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide,
        renderOrder: 2,
        emissive: portalHex, emissiveIntensity: nightMode ? 1.05 : 0.42,
        dayEmissive: portalHex, dayEmissiveIntensity: 0.42,
        nightEmissive: portalHex, nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });
    registerMaterialEffect(matPortal, { scrollUV: [0.16, 0.22], pulseHz: 0.85, pulseAmpRange: [0.75, 1.30] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        const pt = rHex(applied.accentColor, p.portal);
        if (matByName.mat_gate_base) matByName.mat_gate_base.color.set(p.base);
        if (matByName.mat_gate_armor) matByName.mat_gate_armor.color.set(p.armor);
        if (matByName.mat_gate_frame) matByName.mat_gate_frame.color.set(p.frame);
        if (matByName.mat_gate_ring_outer) matByName.mat_gate_ring_outer.color.set(p.ringOuter);
        if (matByName.mat_gate_ring_inner) matByName.mat_gate_ring_inner.color.set(p.ringInner);
        if (matByName.mat_gate_glow) {
            matByName.mat_gate_glow.color.set(g);
            setDayEmissive(matByName.mat_gate_glow, g, 0.38);
            setNightEmissive(matByName.mat_gate_glow, g, 1.55);
        }
        if (matByName.mat_gate_portal) {
            matByName.mat_gate_portal.color.set(pt);
            setDayEmissive(matByName.mat_gate_portal, pt, 0.42);
            setNightEmissive(matByName.mat_gate_portal, pt, 1.05);
        }
    });

    const buildRingPts = (radius, segs, cw = false) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2 * (cw ? -1 : 1);
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    // ---- 1. Stepped Boarding Dais & Ramps ----
    const baseGroup = makeGroup('gate_dais_group');
    animGroup.add(baseGroup);

    const daisTier1 = markNamedPart(makeMesh(
        'gate_dais_tier1',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseTier1H, L.baseD, 0.05 * S, 2, 2.5)),
        matBase
    ));
    daisTier1.position.set(0, L.baseTier1H * 0.5, 0);
    baseGroup.add(daisTier1);

    const daisTier2 = markNamedPart(makeMesh(
        'gate_dais_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.52 * S, L.baseTier2H, L.baseD - 0.56 * S, 0.04 * S, 2, 2.5)),
        matFrame
    ));
    daisTier2.position.set(0, L.baseTier1H + L.baseTier2H * 0.5, 0);
    baseGroup.add(daisTier2);

    const walkwayPlate = makeMesh(
        'gate_walkway_deck',
        makeRoundedBox(2.20 * S, 0.05 * S, L.baseD - 0.64 * S, 0.015 * S, 2, 2.5),
        matArmor
    );
    walkwayPlate.position.set(0, L.daisTopY + 0.02 * S, 0);
    baseGroup.add(walkwayPlate);

    const rampProfile = [
        [-0.58 * S, 0],
        [0.58 * S, 0],
        [0.58 * S, 0.06 * S],
        [-0.36 * S, L.daisTopY + 0.04 * S],
        [-0.58 * S, L.daisTopY + 0.04 * S]
    ];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, 1.96 * S, 0.02 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sz of [1, -1]) {
        const ramp = makeMesh(`gate_boarding_ramp_${sz > 0 ? 'front' : 'rear'}`, rampGeo, matFrame);
        ramp.position.set(0, 0.005 * S, sz * (L.baseD * 0.5 + 0.14 * S));
        if (sz < 0) ramp.rotation.y = Math.PI;
        baseGroup.add(ramp);
    }
    rampGeo.dispose();

    const stripGeo = makeRoundedBox(1.62 * S, 0.022 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (const sz of [1, -1]) {
        for (let r = 0; r < 3; r++) {
            const frac = (r + 1) / 4;
            const tread = makeMesh(`gate_ramp_tread_${sz > 0 ? 'f' : 'b'}_${r + 1}`, stripGeo, matHardware);
            tread.position.set(0, L.daisTopY * (1 - frac) + 0.055 * S, sz * (L.baseD * 0.5 - 0.18 * S + frac * 0.72 * S));
            tread.rotation.x = sz * 0.32;
            baseGroup.add(tread);
        }
    }
    stripGeo.dispose();

    const guideStripGeo = makeRoundedBox(0.06 * S, 0.024 * S, 2.18 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const guide = makeMesh(`gate_walkway_guide_${sx > 0 ? 'l' : 'r'}`, guideStripGeo, matGlow, false);
        guide.position.set(sx * 0.96 * S, L.daisTopY + 0.042 * S, 0);
        baseGroup.add(guide);
    }
    guideStripGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gate_dais_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseTier1H + 0.02 * S, sz * (L.baseD * 0.43));
            baseGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // ---- 2. Twin Structural Buttress Pylons & Pipe Ports ----
    const pylonGroups = { l: makeGroup('gate_pylon_l_group'), r: makeGroup('gate_pylon_r_group') };
    animGroup.add(pylonGroups.l, pylonGroups.r);

    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.pylonH, 1.18 * S, 0.06 * S, 2, 2.45, 0.78));
    const pylonFootGeo = makeRoundedBox(0.96 * S, 0.28 * S, 1.44 * S, 0.05 * S, 2, 2.5);
    const finGeo = makeRoundedBox(0.46 * S, 0.05 * S, 0.14 * S, 0.01 * S, 1, 2.5);
    const canisterGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.18 * S, 0.78 * S],
        [0.14 * S, 0.88 * S], [0.09 * S, 0.92 * S], [0, 0.92 * S]
    ], 14);
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0.15 * S, 0.06 * S],
        [0.15 * S, 0.26 * S], [0.19 * S, 0.26 * S], [0.19 * S, 0.31 * S], [0, 0.31 * S]
    ], 14);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pg = pylonGroups[tag];

        const foot = makeMesh(`gate_pylon_foot_${tag}`, pylonFootGeo, matFrame);
        foot.position.set(sx * L.pylonX, L.daisTopY + 0.12 * S, 0);
        pg.add(foot);

        const body = markNamedPart(makeMesh(`gate_pylon_body_${tag}`, pylonBodyGeo, matArmor));
        body.position.set(sx * L.pylonX, L.daisTopY + L.pylonH * 0.5 - 0.04 * S, 0);
        pg.add(body);

        const buttressCap = makeMesh(
            `gate_pylon_cradle_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.42 * S, 0.82 * S, 0.04 * S, 2, 2.5)),
            matFrame
        );
        buttressCap.position.set(sx * (L.pylonX - 0.12 * S), L.ringCenterY, 0);
        pg.add(buttressCap);

        makeStrutBetween(
            `gate_pylon_strut_${tag}`,
            [sx * (L.pylonX + 0.24 * S), L.daisTopY + 0.22 * S, 0],
            [sx * (L.pylonX - 0.08 * S), L.ringCenterY - 0.24 * S, 0],
            [0.09 * S, 0.075 * S],
            matHardware,
            { embed: 0.04 * S, parent: pg }
        );

        for (let f = 0; f < 5; f++) {
            const fin = makeMesh(`gate_pylon_fin_${tag}_${f + 1}`, finGeo, matFrame);
            fin.position.set(sx * L.pylonX, L.daisTopY + 0.56 * S + f * 0.24 * S, -0.56 * S);
            pg.add(fin);
        }

        const canister = makeMesh(`gate_coolant_tank_${tag}`, canisterGeo, matRingOuter);
        canister.position.set(sx * (L.pylonX + 0.16 * S), L.daisTopY + 0.22 * S, -0.44 * S);
        pg.add(canister);

        const flange = makeMesh(`gate_pipe_port_${tag}`, flangeGeo, matHardware);
        flange.rotation.z = -sx * Math.PI * 0.5;
        flange.position.set(sx * (L.pylonX + 0.34 * S), L.portY, 0);
        pg.add(flange);

        const beacon = makeMesh(`gate_pylon_beacon_${tag}`, new THREE.SphereGeometry(0.08 * S, 10, 8), matGlow, false);
        beacon.position.set(sx * (L.pylonX + 0.14 * S), L.daisTopY + L.pylonH + 0.02 * S, 0.18 * S);
        pg.add(beacon);
    }
    pylonBodyGeo.dispose();
    pylonFootGeo.dispose();
    finGeo.dispose();
    canisterGeo.dispose();
    flangeGeo.dispose();

    // Asymmetric right-side telemetry mast on top of right pylon (-X)
    const mastBase = makeMesh('gate_sensor_mast_base', makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.02 * S, 2, 2.5), matFrame);
    mastBase.position.set(-L.pylonX, L.daisTopY + L.pylonH + 0.03 * S, -0.18 * S);
    pylonGroups.r.add(mastBase);
    const mastPole = makeMesh('gate_sensor_mast_pole', makeLatheProfile([[0, 0], [0.045 * S, 0], [0.032 * S, 0.92 * S], [0, 0.92 * S]], 10), matHardware);
    mastPole.position.set(-L.pylonX, L.daisTopY + L.pylonH + 0.08 * S, -0.18 * S);
    pylonGroups.r.add(mastPole);
    const mastDish = makeMesh('gate_sensor_dish', makeLatheProfile([[0, 0], [0.22 * S, 0.08 * S], [0.24 * S, 0.11 * S], [0.18 * S, 0.11 * S], [0, 0.04 * S]], 14), matArmor);
    mastDish.rotation.x = Math.PI * 0.36;
    mastDish.position.set(-L.pylonX, L.daisTopY + L.pylonH + 0.88 * S, -0.10 * S);
    pylonGroups.r.add(mastDish);

    // Rear service junction box & circular gauge on right pylon back
    const rearBox = makeMesh('gate_rear_junction_box', makeRecessedPanel(0.56 * S, 0.62 * S, 0.18 * S, 0.05 * S, 0.04 * S, 0.015 * S, { upAxis: '-z' }), matFrame);
    rearBox.position.set(L.pylonX, L.daisTopY + 1.88 * S, -0.54 * S);
    pylonGroups.l.add(rearBox);

    const matRearGauge = makeCanvasDecal('mat_gate_rear_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FLUX', w * 0.5, h * 0.78, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
    const gaugeHousing = makeMesh('gate_rear_gauge_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0, 0.05 * S]], 16), matHardware);
    gaugeHousing.rotation.x = -Math.PI * 0.5;
    gaugeHousing.position.set(L.pylonX, L.daisTopY + 1.88 * S, -0.62 * S);
    pylonGroups.l.add(gaugeHousing);
    mountSurfaceDecal('gate_rear_gauge_face', gaugeHousing, matRearGauge, [0.27 * S, 0.27 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: pylonGroups.l });

    // ---- 3. Outer Stator Ring, Zenith Crown & Dynamic Chevrons ----
    const statorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildRingPts(L.rStatorOuter, 32, false),
        L.statorDepth,
        0.045 * S,
        { axis: 'z', bevelSegments: 2, holes: [buildRingPts(L.rStatorInner, 32, true)] }
    ));
    const statorRing = markNamedPart(makeMesh('gate_stator_ring', statorGeo, matArmor));
    statorRing.position.set(0, L.ringCenterY, 0);
    animGroup.add(statorRing);
    statorGeo.dispose();

    const rimTrimGeo = makeBeveledExtrude(
        buildRingPts(L.rStatorOuter - 0.06 * S, 32, false),
        0.06 * S,
        0.015 * S,
        { axis: 'z', bevelSegments: 1, holes: [buildRingPts(L.rStatorOuter - 0.19 * S, 32, true)] }
    );
    for (const sz of [1, -1]) {
        const rim = makeMesh(`gate_stator_rim_${sz > 0 ? 'front' : 'rear'}`, rimTrimGeo, matFrame);
        rim.position.set(0, L.ringCenterY, sz * (L.statorDepth * 0.5 + 0.025 * S));
        animGroup.add(rim);
    }
    rimTrimGeo.dispose();

    // Lower cradle saddle bridging stator bottom cleanly into dais
    const cradleBlock = makeMesh(
        'gate_lower_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.52 * S, 0.96 * S, 0.05 * S, 2, 2.5)),
        matFrame
    );
    cradleBlock.position.set(0, L.daisTopY + 0.22 * S, 0);
    animGroup.add(cradleBlock);

    // Zenith crown keystone at top of stator ring (+Y)
    const crownBlock = markNamedPart(makeMesh(
        'gate_zenith_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.44 * S, 0.72 * S, 0.05 * S, 2, 2.5, 0.82)),
        matArmor
    ));
    crownBlock.position.set(0, L.ringCenterY + L.rStatorOuter + 0.08 * S, 0);
    animGroup.add(crownBlock);

    const crownFinGeo = makeRoundedBox(0.08 * S, 0.34 * S, 0.54 * S, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cFin = makeMesh(`gate_crown_fin_${sx > 0 ? 'l' : 'r'}`, crownFinGeo, matFrame);
        cFin.position.set(sx * 0.34 * S, L.ringCenterY + L.rStatorOuter + 0.36 * S, 0);
        animGroup.add(cFin);
    }
    crownFinGeo.dispose();

    // Dynamic Chevron Lock Clamps distributed around upper 270° arc (clear of dais cradle)
    const chevHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.54 * S, 0.72 * S, 0.04 * S, 2, 2.5, 0.76));
    const chevJawGeo = makeRoundedBox(0.11 * S, 0.44 * S, 0.78 * S, 0.02 * S, 1, 2.5);
    const chevGemGeo = makeRoundedBox(0.16 * S, 0.26 * S, 0.76 * S, 0.025 * S, 1, 2.5);

    const arcStart = -Math.PI * 0.74;
    const arcEnd = Math.PI * 0.74;
    for (let i = 0; i < L.chevronCount; i++) {
        const frac = L.chevronCount > 1 ? i / (L.chevronCount - 1) : 0.5;
        const theta = arcStart + frac * (arcEnd - arcStart);
        const cg = makeGroup(`gate_chevron_${i + 1}`);
        const rMid = L.rStatorOuter - 0.04 * S;
        cg.position.set(Math.sin(theta) * rMid, L.ringCenterY + Math.cos(theta) * rMid, 0);
        cg.rotation.z = -theta;
        animGroup.add(cg);

        cg.add(makeMesh(`gate_chevron_body_${i + 1}`, chevHousingGeo, matFrame));
        for (const sx of [-1, 1]) {
            const jaw = makeMesh(`gate_chevron_jaw_${i + 1}_${sx > 0 ? 'l' : 'r'}`, chevJawGeo, matRingOuter);
            jaw.position.set(sx * 0.19 * S, -0.02 * S, 0);
            cg.add(jaw);
        }
        const gem = makeMesh(`gate_chevron_gem_${i + 1}`, chevGemGeo, matGlow, false);
        gem.position.set(0, -0.04 * S, 0);
        cg.add(gem);
    }
    chevHousingGeo.dispose();
    chevJawGeo.dispose();
    chevGemGeo.dispose();

    // ---- 4. Rotary Ring 1: Outer Glyph Gear Ring (`ring_outer_pivot`) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildRingPts(L.rOuterRingOut, 32, false),
        L.outerRingDepth,
        0.024 * S,
        { axis: 'z', bevelSegments: 1, holes: [buildRingPts(L.rOuterRingIn, 32, true)] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('gate_outer_rotary_ring', outerRingGeo, matRingOuter)));
    outerRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.14 * S, 0.20 * S, 0.34 * S, 0.018 * S, 1, 2.5);
    const pipGeo = makeRoundedBox(0.06 * S, 0.10 * S, 0.36 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const rLug = (L.rOuterRingOut + L.rOuterRingIn) * 0.5;
        const lug = makeMesh(`gate_outer_lug_${i + 1}`, lugGeo, matFrame);
        lug.position.set(Math.cos(a) * rLug, Math.sin(a) * rLug, 0);
        lug.rotation.z = a - Math.PI * 0.5;
        ringOuterPivot.add(lug);
        if (i % 2 === 0) {
            const pip = makeMesh(`gate_outer_pip_${i + 1}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(a) * rLug, Math.sin(a) * rLug, 0);
            pip.rotation.z = a - Math.PI * 0.5;
            ringOuterPivot.add(pip);
        }
    }
    lugGeo.dispose();
    pipGeo.dispose();

    // ---- 5. Rotary Ring 2: Counter-Rotating Inner Focus Ring (`ring_inner_pivot`) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildRingPts(L.rInnerRingOut, 28, false),
        L.innerRingDepth,
        0.018 * S,
        { axis: 'z', bevelSegments: 1, holes: [buildRingPts(L.rInnerRingIn, 28, true)] }
    ));
    ringInnerPivot.add(markNamedPart(makeMesh('gate_inner_focus_ring', innerRingGeo, matRingInner)));
    innerRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.10 * S, 0.22 * S, 0.22 * S, 0.014 * S, 1, 2.5, 0.72);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rVane = L.rInnerRingIn + 0.04 * S;
        const vane = makeMesh(`gate_focus_vane_${i + 1}`, vaneGeo, matHardware);
        vane.position.set(Math.cos(a) * rVane, Math.sin(a) * rVane, 0);
        vane.rotation.z = a + Math.PI * 0.5;
        ringInnerPivot.add(vane);
    }
    vaneGeo.dispose();

    // ---- 6. Energy Core / Event Horizon Vortex (`core_pivot`) ----
    if (L.hasPortalVortex) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const horizonGeo = makeShockwaveRingGeo(0.06 * S, L.rPortal, 0.05 * S, {
            radialSeg: 28, ringSeg: 6, waveCount: 6, waveAmp: 0.032 * S, vfxFadeEnds: false
        });
        horizonGeo.rotateX(Math.PI * 0.5);
        const horizonMesh = markNamedPart(makeMesh('gate_event_horizon', horizonGeo, matPortal, false));
        horizonMesh.userData.allowFloat = true;
        corePivot.add(horizonMesh);
        horizonGeo.dispose();

        const swirlGeo = makeShockwaveRingGeo(L.rPortal * 0.76, L.rPortal * 1.01, 0.10 * S, {
            radialSeg: 28, ringSeg: 4, waveCount: 8, waveAmp: 0.022 * S, vfxFadeEnds: true
        });
        swirlGeo.rotateX(Math.PI * 0.5);
        const swirlMesh = makeMesh('gate_horizon_halo', swirlGeo, matGlow, false);
        swirlMesh.userData.allowFloat = true;
        corePivot.add(swirlMesh);
        swirlGeo.dispose();
    }

    // ---- 7. Asymmetric Front-Left DHD Telemetry Console & Power Conduit ----
    if (L.hasControlConsole) {
        const consoleGroup = makeGroup('gate_console_group');
        animGroup.add(consoleGroup);

        const cx = 1.98 * S;
        const cz = 1.04 * S;

        const cBase = makeMesh('gate_console_plinth', makeRoundedBox(0.74 * S, 0.14 * S, 0.62 * S, 0.03 * S, 2, 2.5), matFrame);
        cBase.position.set(cx, L.daisTopY + 0.06 * S, cz);
        consoleGroup.add(cBase);

        const cPedestal = makeMesh('gate_console_pedestal', makeRoundedBox(0.42 * S, 0.84 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.82), matArmor);
        cPedestal.position.set(cx, L.daisTopY + 0.50 * S, cz);
        consoleGroup.add(cPedestal);

        const deskHost = makeGroup('gate_console_head');
        deskHost.position.set(cx, L.daisTopY + 0.96 * S, cz + 0.04 * S);
        deskHost.rotation.set(0.46, -0.34, 0);
        consoleGroup.add(deskHost);

        const deskBody = markNamedPart(makeMesh(
            'gate_console_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(0.78 * S, 0.14 * S, 0.54 * S, 0.03 * S, 2, 2.5)),
            matFrame
        ));
        deskHost.add(deskBody);

        const matConsoleUI = makeCanvasDecal('mat_gate_console_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0B1320';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.32, h * 0.52, h * 0.28, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('WARP LOCK', w * 0.56, h * 0.34, w * 0.36);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.fillRect(w * 0.56, h * 0.48, w * 0.32, 22);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('CHEVRON OK', w * 0.56, h * 0.74, w * 0.36);
        }, {
            width: 512, height: 320, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('gate_console_screen', deskBody, matConsoleUI, [0.64 * S, 0.40 * S], {
            face: '+y', surfaceOffset: 0.006 * S, parent: deskHost
        });

        const visorGlass = makeMesh('gate_console_glass', makeRoundedBox(0.68 * S, 0.02 * S, 0.44 * S, 0.008 * S, 1, 2.5), matGlass, false);
        visorGlass.position.set(0, 0.082 * S, 0);
        deskHost.add(visorGlass);

        // Armored umbilical power cable from console pedestal back to left pylon
        const cablePts = [
            [cx, L.daisTopY + 0.36 * S, cz - 0.14 * S],
            [cx + 0.12 * S, L.daisTopY + 0.14 * S, cz * 0.45],
            [L.pylonX, L.daisTopY + 0.22 * S, 0.34 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.065 * S, 0.06 * S, 0.07 * S], 14, 8, { capEnds: true });
        consoleGroup.add(makeMesh('gate_console_conduit', cableGeo, matFrame));
        cableGeo.dispose();
    }

    // ---- 8. Sockets & Colliders ----
    addSocket('port_a', animGroup, [-L.pylonX - 0.64 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pylonX + 0.64 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_gate_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pylonGroups.l, { name: 'col_gate_pylon_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(pylonGroups.r, { name: 'col_gate_pylon_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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