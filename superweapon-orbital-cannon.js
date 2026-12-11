// Asset: superweapon_orbital_cannon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Octagonal armored plinth -> 360° slew turret -> elevated recoil railgun + spinning gyro collimator

export const meta = {
    id: 'superweapon_orbital_cannon',
    name: 'Superweapon Orbital Cannon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_elevation', 'recoil_cannon', 'pipe_ports', 'energy_core'],
    sceneTags: ['orbital_cannon', 'superweapon', 'space', 'turret', 'sci_fi', 'railgun', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'obsidian_stealth', 'solar_hegemony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        coilRings: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasShieldVanes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard Orbital Array',
            values: { colorway: 'vanguard_white', accentColor: '', barrelLength: 1.0, coilRings: 3, hasShieldVanes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Battery',
            values: { colorway: 'obsidian_stealth', accentColor: '', barrelLength: 0.8, coilRings: 2, hasShieldVanes: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Solar Siege Supercannon',
            values: { colorway: 'solar_hegemony', accentColor: '', barrelLength: 1.25, coilRings: 5, hasShieldVanes: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Charge Primed',
            values: { colorway: 'obsidian_stealth', accentColor: '#00E5FF', barrelLength: 1.05, coilRings: 4, hasShieldVanes: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Long-Rail',
            values: { colorway: 'solar_hegemony', accentColor: '#FF3B6B', barrelLength: 1.15, coilRings: 4, hasShieldVanes: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_targeting_radar', 'fusion_capacitor_bank', 'space_defense_pylon', 'heavy_ammo_loader_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'obsidian_stealth', 'solar_hegemony'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.25, 1.0);
    const coilRings = clampInt(options.coilRings, 2, 5, 3);
    const hasShieldVanes = options.hasShieldVanes !== undefined ? Boolean(options.hasShieldVanes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, coilRings, hasShieldVanes, nightMode, scale: S });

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
        vanguard_white: {
            armor: '#D8E0E8',
            frame: '#3A414A',
            steel: '#B8C4D0',
            copper: '#D4A24C',
            base: '#282E38',
            rubber: '#1E222A',
            glow: '#00E5FF',
            stripe: '#2F6FD6'
        },
        obsidian_stealth: {
            armor: '#323844',
            frame: '#222630',
            steel: '#8C9AA8',
            copper: '#C68B3C',
            base: '#1B1F27',
            rubber: '#14171D',
            glow: '#FF3B6B',
            stripe: '#525964'
        },
        solar_hegemony: {
            armor: '#E2C285',
            frame: '#3D352E',
            steel: '#C8B08A',
            copper: '#D4A24C',
            base: '#2B2622',
            rubber: '#201C18',
            glow: '#FF9E2C',
            stripe: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barrelLength,
        coilRings,
        hasShieldVanes,
        plinthH: 0.44 * S,
        rPlinth: 1.22 * S,
        plinthStepH: 0.16 * S,
        rPlinthTop: 0.96 * S,
        slewY: 0.64 * S,
        rSlew: 0.86 * S,
        deckH: 0.24 * S,
        rDeck: 0.88 * S,
        trunnionX: 0.50 * S,
        trunnionY: 0.72 * S,
        trunnionZ: 0.04 * S,
        cradleHalfW: 0.36 * S,
        breechW: 0.56 * S,
        breechH: 0.48 * S,
        breechL: 1.08 * S,
        recoilZ: 0.48 * S,
        recoilStroke: 0.26 * S,
        barrelL: 1.78 * barrelLength * S,
        rCoil: 0.27 * S,
        rGyro: 0.33 * S,
        portY: 0.24 * S,
        rPipe: 0.125 * S,
        rCore: 0.14 * S,
        rOptic: 0.11 * S,
        restElevRad: -0.34
    });

    const makePolygonPts = (sides, radius, startAngle = 0, reverse = false) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const idx = reverse ? (sides - 1 - i) : i;
            const a = startAngle + (idx / sides) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const matBase = makeMat('mat_orb_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_orb_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'rubber'
    });
    const matArmor = makeMat('mat_orb_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.14,
        hdrMetalness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_orb_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.46,
        metalness: 0.10
    });
    const matFrame = makeMat('mat_orb_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.48,
        hdrMetalness: 0.78,
        microKind: 'carbon_weave'
    });
    const matSteel = makeMat('mat_orb_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSlewRing = makeMat('mat_orb_slew_ring', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRotorRing = makeMat('mat_orb_rotor_ring', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_orb_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_orb_optic_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.78,
        depthWrite: false
    });
    const matGlow = makeMat('mat_orb_emissive_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_orb_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.copper;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.copper;
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(28 + i * 76, 26, 44, 18);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORB-09', w * 0.5, h * 0.48, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('CLASS-S MASS DRIVER', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512,
        height: 256,
        roughness: 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matDial = makeCanvasDecal('mat_orb_charge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 16;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 2.05);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GW', w * 0.5, h * 0.76, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orb_base) matByName.mat_orb_base.color.set(p.base);
        if (matByName.mat_orb_rubber) matByName.mat_orb_rubber.color.set(p.rubber);
        if (matByName.mat_orb_armor) matByName.mat_orb_armor.color.set(p.armor);
        if (matByName.mat_orb_stripe) matByName.mat_orb_stripe.color.set(p.stripe);
        if (matByName.mat_orb_frame) matByName.mat_orb_frame.color.set(p.frame);
        if (matByName.mat_orb_steel) matByName.mat_orb_steel.color.set(p.steel);
        if (matByName.mat_orb_slew_ring) matByName.mat_orb_slew_ring.color.set(p.steel);
        if (matByName.mat_orb_rotor_ring) matByName.mat_orb_rotor_ring.color.set(p.copper);
        if (matByName.mat_orb_copper) matByName.mat_orb_copper.color.set(p.copper);
        if (matByName.mat_orb_emissive_core) {
            matByName.mat_orb_emissive_core.color.set(g);
            setDayEmissive(matByName.mat_orb_emissive_core, g, 0.36);
            setNightEmissive(matByName.mat_orb_emissive_core, g, 1.65);
        }
        if (matByName.mat_orb_stencil_decal) {
            setDayEmissive(matByName.mat_orb_stencil_decal, g, 0.18);
            setNightEmissive(matByName.mat_orb_stencil_decal, g, 0.95);
        }
        if (matByName.mat_orb_charge_dial) {
            setDayEmissive(matByName.mat_orb_charge_dial, g, 0.22);
            setNightEmissive(matByName.mat_orb_charge_dial, g, 1.15);
        }
    });

    // ---- 1. Static Armored Plinth & Outriggers (all strictly below slewY for zero yaw clip) ----
    const plinthGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makePolygonPts(8, L.rPlinth, Math.PI / 8), L.plinthH, 0.032 * S, { axis: 'y', bevelSegments: 2 })
    );
    const plinthBase = markNamedPart(makeMesh('orb_armored_plinth', plinthGeo, matBase));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const plinthTierGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makePolygonPts(8, L.rPlinthTop, Math.PI / 8), L.plinthStepH, 0.024 * S, { axis: 'y', bevelSegments: 2 })
    );
    const plinthTier = makeMesh('orb_plinth_collar', plinthTierGeo, matFrame);
    plinthTier.position.set(0, L.plinthH + L.plinthStepH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthTier);
    plinthTierGeo.dispose();

    const footPadGeo = makeRoundedBox(0.42 * S, 0.09 * S, 0.54 * S, 0.02 * S, 2, 2.4);
    const footStrutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.46 * S, 0.024 * S, 2, 2.45, 0.82));
    const boltGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.cos(ang) * (L.rPlinth * 0.94);
        const cz = Math.sin(ang) * (L.rPlinth * 0.94);
        const footPad = makeMesh(`orb_outrigger_pad_${i + 1}`, footPadGeo, matRubber);
        footPad.position.set(cx, 0.045 * S, cz);
        footPad.rotation.y = -ang + Math.PI * 0.5;
        const footStrut = makeMesh(`orb_outrigger_arm_${i + 1}`, footStrutGeo, matArmor);
        footStrut.position.set(Math.cos(ang) * (L.rPlinth * 0.84), 0.19 * S, Math.sin(ang) * (L.rPlinth * 0.84));
        footStrut.rotation.y = -ang + Math.PI * 0.5;
        const bolt = makeMesh(`orb_outrigger_bolt_${i + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 1.02), 0.105 * S, Math.sin(ang) * (L.rPlinth * 1.02));
        bolt.rotation.y = -ang;
        animGroup.add(footPad, footStrut, bolt);
    }
    footPadGeo.dispose();
    footStrutGeo.dispose();
    boltGeo.dispose();

    const frontPanelGeo = makeRecessedPanel(0.76 * S, 0.30 * S, 0.12 * S, 0.055 * S, 0.03 * S, 0.012 * S, { face: '+z' });
    const frontPanel = makeMesh('orb_front_status_bay', frontPanelGeo, matFrame);
    frontPanel.position.set(0, 0.23 * S, L.rPlinth * 0.91);
    animGroup.add(frontPanel);
    frontPanelGeo.dispose();
    mountSurfaceDecal('orb_front_stencil', frontPanel, matStencil, [0.58 * S, 0.22 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        insideRecess: true,
        recessDepth: 0.025 * S,
        parent: animGroup
    });

    const rearBusGeo = makeRecessedPanel(0.78 * S, 0.32 * S, 0.18 * S, 0.055 * S, 0.04 * S, 0.014 * S, { face: '-z' });
    const rearBus = makeMesh('orb_rear_power_bus', rearBusGeo, matFrame);
    rearBus.position.set(0, 0.24 * S, -L.rPlinth * 0.91);
    animGroup.add(rearBus);
    rearBusGeo.dispose();

    const rearVentGeo = makeRoundedBox(0.56 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.5);
    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(`orb_rear_bus_vent_${v + 1}`, rearVentGeo, matSteel);
        vent.position.set(0, 0.15 * S + v * 0.08 * S, -L.rPlinth * 0.99);
        animGroup.add(vent);
    }
    rearVentGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.05 * S], [L.rPipe, 0.05 * S],
        [L.rPipe, 0.22 * S], [0.145 * S, 0.22 * S], [0.145 * S, 0.26 * S], [0, 0.26 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`orb_power_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rPlinth * 0.88), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 2. 360-Degree Turret Yaw Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.45), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('orb_slew_ring_gear', slewGearGeo, matSlewRing));
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makePolygonPts(8, L.rDeck, Math.PI / 8), L.deckH, 0.028 * S, { axis: 'y', bevelSegments: 2 })
    );
    const deckMesh = markNamedPart(makeMesh('orb_turret_deck', deckGeo, matArmor));
    deckMesh.position.set(0, L.deckH * 0.5 + 0.04 * S, 0);
    turretYawPivot.add(deckMesh);
    deckGeo.dispose();

    const hatchGeo = makeRoundedBox(0.32 * S, 0.045 * S, 0.28 * S, 0.012 * S, 2, 2.4);
    const topHatch = makeMesh('orb_deck_service_hatch', hatchGeo, matFrame);
    topHatch.position.set(0, L.deckH + 0.055 * S, -0.46 * S);
    turretYawPivot.add(topHatch);
    hatchGeo.dispose();

    const cheekPts = [
        [-0.56 * S, 0],
        [0.44 * S, 0],
        [0.34 * S, 0.72 * S],
        [-0.08 * S, 0.84 * S],
        [-0.54 * S, 0.52 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(cheekPts, 0.18 * S, 0.022 * S, { axis: 'x', bevelSegments: 2 })
    );
    const hubCapGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.20 * S, 0.05 * S], [0.15 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`orb_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.trunnionX, L.deckH + 0.02 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`orb_trunnion_hub_${tag}`, hubCapGeo, matSteel);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionX + 0.085 * S), L.trunnionY, L.trunnionZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    hubCapGeo.dispose();

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.52 * S, 0.56 * S, 0.036 * S, 2, 2.45, 0.90));
    const bustle = markNamedPart(makeMesh('orb_rear_bustle', bustleGeo, matFrame));
    bustle.position.set(0, L.deckH + 0.27 * S, -0.62 * S);
    turretYawPivot.add(bustle);
    bustleGeo.dispose();

    const heatsinkGeo = makeRoundedBox(0.84 * S, 0.038 * S, 0.11 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`orb_bustle_heatsink_${f + 1}`, heatsinkGeo, matSteel);
        fin.position.set(0, L.deckH + 0.12 * S + f * 0.10 * S, -0.92 * S);
        turretYawPivot.add(fin);
    }
    heatsinkGeo.dispose();

    // Energy Core Reactor (core_pivot) nested cleanly on rear bustle
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.deckH + 0.58 * S, -0.64 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystalGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    corePivot.add(markNamedPart(makeMesh('orb_plasma_core_crystal', coreCrystalGeo, matGlow, false)));
    coreCrystalGeo.dispose();

    const coreCageGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.024 * S, 8, lodSeg(16, 12));
    corePivot.add(makeMesh('orb_core_containment_ring', coreCageGeo, matRotorRing));
    coreCageGeo.dispose();

    const coreShroudGeo = makeRoundedBox(0.46 * S, 0.16 * S, 0.42 * S, 0.024 * S, 2, 2.4);
    const coreShroud = makeMesh('orb_core_cradle', coreShroudGeo, matArmor);
    coreShroud.position.set(0, L.deckH + 0.48 * S, -0.64 * S);
    turretYawPivot.add(coreShroud);
    coreShroudGeo.dispose();

    // Hero Asymmetry Left (+X): Orbital Fire-Control Sensor Pod & Comms Mast
    const sensorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.44 * S, 0.03 * S, 2, 2.4));
    const sensorPod = markNamedPart(makeMesh('orb_targeting_pod_l', sensorPodGeo, matArmor));
    sensorPod.position.set(L.trunnionX + 0.24 * S, L.deckH + 0.46 * S, -0.06 * S);
    turretYawPivot.add(sensorPod);
    sensorPodGeo.dispose();

    const opticRimGeo = makeLatheProfile([
        [0, 0], [L.rOptic * 1.25, 0], [L.rOptic * 1.25, 0.07 * S], [L.rOptic * 0.92, 0.09 * S], [0, 0.09 * S]
    ], lodSeg(14, 10));
    opticRimGeo.rotateX(Math.PI * 0.5);
    const opticRim = makeMesh('orb_targeting_bezel', opticRimGeo, matFrame);
    opticRim.position.set(L.trunnionX + 0.24 * S, L.deckH + 0.46 * S, 0.15 * S);
    turretYawPivot.add(opticRim);
    opticRimGeo.dispose();

    const opticLensGeo = new THREE.SphereGeometry(L.rOptic * 0.9, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('orb_targeting_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(L.trunnionX + 0.24 * S, L.deckH + 0.46 * S, 0.20 * S);
    turretYawPivot.add(opticLens);
    opticLensGeo.dispose();

    const antennaGeo = makeTaperedTube([[0, 0, 0], [0, 0.58 * S, -0.06 * S]], [0.022 * S, 0.008 * S], 6, 8);
    const antenna = makeMesh('orb_comms_antenna_l', antennaGeo, matSteel);
    antenna.position.set(L.trunnionX + 0.28 * S, L.deckH + 0.62 * S, -0.18 * S);
    turretYawPivot.add(antenna);
    antennaGeo.dispose();

    const beaconTip = makeMesh('orb_antenna_beacon', new THREE.SphereGeometry(0.032 * S, 8, 8), matGlow, false);
    beaconTip.position.set(L.trunnionX + 0.28 * S, L.deckH + 1.20 * S, -0.24 * S);
    turretYawPivot.add(beaconTip);

    // Hero Asymmetry Right (-X): External Capacitor Drum, Charge Dial & High-Voltage Conduit
    const capDrumGeo = makeLatheProfile([
        [0, -0.22 * S], [0.16 * S, -0.22 * S], [0.18 * S, -0.16 * S],
        [0.18 * S, 0.16 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]
    ], lodSeg(16, 12));
    capDrumGeo.rotateX(Math.PI * 0.5);
    const capDrum = markNamedPart(makeMesh('orb_capacitor_drum_r', capDrumGeo, matCopper));
    capDrum.position.set(-(L.trunnionX + 0.25 * S), L.deckH + 0.34 * S, -0.16 * S);
    turretYawPivot.add(capDrum);
    capDrumGeo.dispose();

    mountSurfaceDecal('orb_capacitor_dial', capDrum, matDial, [0.24 * S, 0.24 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: turretYawPivot
    });

    const hvConduitGeo = makeTaperedTube([
        [-(L.trunnionX + 0.25 * S), L.deckH + 0.34 * S, -0.36 * S],
        [-(L.trunnionX + 0.16 * S), L.deckH + 0.32 * S, -0.58 * S],
        [-0.36 * S, L.deckH + 0.30 * S, -0.62 * S]
    ], 0.042 * S, 10, 8);
    turretYawPivot.add(makeMesh('orb_hv_conduit_r', hvConduitGeo, matRubber));
    hvConduitGeo.dispose();

    // ---- 3. Elevating Cannon Cradle (barrel_pitch_pivot -> barrel_pitch_offset) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.restElevRad, 0, 0] });

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechL, 0.036 * S, 2, 2.45));
    const breechMesh = markNamedPart(makeMesh('orb_cannon_breech', breechGeo, matArmor));
    breechMesh.position.set(0, 0.04 * S, 0.02 * S);
    barrelPitchOffset.add(breechMesh);
    breechGeo.dispose();

    const stripeCapGeo = makeRoundedBox(L.breechW * 0.72, 0.065 * S, L.breechL * 0.76, 0.016 * S, 2, 2.4);
    const stripeCap = makeMesh('orb_breech_top_shroud', stripeCapGeo, matStripe);
    stripeCap.position.set(0, L.breechH * 0.5 + 0.055 * S, -0.02 * S);
    barrelPitchOffset.add(stripeCap);
    stripeCapGeo.dispose();

    const breechBlockGeo = makeRoundedBox(L.breechW * 0.82, L.breechH * 0.72, 0.20 * S, 0.024 * S, 2, 2.4);
    const breechBlock = makeMesh('orb_breech_lock_rear', breechBlockGeo, matFrame);
    breechBlock.position.set(0, 0.04 * S, -L.breechL * 0.5 - 0.08 * S);
    barrelPitchOffset.add(breechBlock);
    breechBlockGeo.dispose();

    const cradleSpineGeo = makeRoundedBox(L.breechW * 0.58, 0.14 * S, 0.82 * S, 0.022 * S, 2, 2.4);
    const cradleSpine = makeMesh('orb_cradle_underframe', cradleSpineGeo, matFrame);
    cradleSpine.position.set(0, -L.breechH * 0.5 - 0.02 * S, 0.18 * S);
    barrelPitchOffset.add(cradleSpine);
    cradleSpineGeo.dispose();

    if (hasShieldVanes) {
        const vanePts = [
            [-0.42 * S, -0.14 * S],
            [0.52 * S, -0.08 * S],
            [0.36 * S, 0.24 * S],
            [-0.36 * S, 0.20 * S]
        ];
        const vaneGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(vanePts, 0.065 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 })
        );
        const vaneGlowGeo = makeRoundedBox(0.022 * S, 0.05 * S, 0.52 * S, 0.006 * S, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const vane = markNamedPart(makeMesh(`orb_shield_vane_${tag}`, vaneGeo, matArmor));
            vane.position.set(sgn * (L.breechW * 0.5 + 0.09 * S), 0.16 * S, 0.28 * S);
            vane.rotation.z = -sgn * 0.26;
            barrelPitchOffset.add(vane);

            const vGlow = makeMesh(`orb_vane_emitter_${tag}`, vaneGlowGeo, matGlow, false);
            vGlow.position.set(sgn * (L.breechW * 0.5 + 0.13 * S), 0.17 * S, 0.30 * S);
            vGlow.rotation.z = -sgn * 0.26;
            barrelPitchOffset.add(vGlow);
        }
        vaneGeo.dispose();
        vaneGlowGeo.dispose();
    }

    // Twin Coupled Hydraulic Elevation Pistons (look_at_pair)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `orb_elev_piston_${tag}`,
            turretYawPivot,
            [sgn * 0.26 * S, L.deckH + 0.06 * S, 0.54 * S],
            barrelPitchOffset,
            [sgn * 0.20 * S, -0.22 * S, 0.46 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.03 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 4. Linear Recoil Railgun Assembly (recoil_pivot) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0.04 * S, L.recoilZ], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, L.barrelL, 0.02 * S, 2, 2.45));
    for (const sy of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`orb_rail_beam_${sy > 0 ? 'top' : 'bot'}`, railGeo, matArmor));
        rail.position.set(0, sy * 0.145 * S, L.barrelL * 0.5);
        recoilPivot.add(rail);
    }
    railGeo.dispose();

    const busbarGeo = makeRoundedBox(0.055 * S, 0.07 * S, L.barrelL * 0.94, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const bar = makeMesh(`orb_rail_busbar_${sx > 0 ? 'l' : 'r'}`, busbarGeo, matSteel);
        bar.position.set(sx * 0.145 * S, 0, L.barrelL * 0.48);
        recoilPivot.add(bar);
    }
    busbarGeo.dispose();

    const spineGlowGeo = makeRoundedBox(0.075 * S, 0.075 * S, L.barrelL * 0.92, 0.018 * S, 1, 2.4);
    const spineGlow = markNamedPart(makeMesh('orb_plasma_channel_spine', spineGlowGeo, matGlow, false));
    spineGlow.position.set(0, 0, L.barrelL * 0.47);
    recoilPivot.add(spineGlow);
    spineGlowGeo.dispose();

    // Parametric Accelerator Coil Rings (2..5)
    const coilOuterPts = makePolygonPts(8, L.rCoil, Math.PI / 8, false);
    const coilInnerHole = makePolygonPts(8, L.rCoil * 0.62, Math.PI / 8, true);
    const coilYokeGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(coilOuterPts, 0.11 * S, 0.016 * S, { axis: 'z', bevelSegments: 2, holes: [coilInnerHole] })
    );
    const coilCoreGeo = new THREE.TorusGeometry(L.rCoil * 0.74, 0.032 * S, 8, lodSeg(16, 12));
    for (let c = 0; c < coilRings; c++) {
        const t = coilRings === 1 ? 0.5 : c / (coilRings - 1);
        const zPos = L.barrelL * (0.18 + t * 0.64);
        const yoke = makeMesh(`orb_coil_yoke_${c + 1}`, coilYokeGeo, matFrame);
        yoke.position.set(0, 0, zPos);
        const copperRing = makeMesh(`orb_coil_inductor_${c + 1}`, coilCoreGeo, matCopper);
        copperRing.position.set(0, 0, zPos);
        recoilPivot.add(yoke, copperRing);
    }
    coilYokeGeo.dispose();
    coilCoreGeo.dispose();

    // Concentric Spinning Magnetic Collimator Gyro (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, L.barrelL * 0.50], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroHole = makePolygonPts(12, L.rGyro * 0.72, 0, true);
    const gyroRingGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(12, L.rGyro, L.rGyro * 0.88, 0.44), 0.08 * S, 0.012 * S, { axis: 'z', bevelSegments: 1, holes: [gyroHole] })
    );
    rotorPivot.add(markNamedPart(makeMesh('orb_collimator_gyro_ring', gyroRingGeo, matRotorRing)));
    gyroRingGeo.dispose();

    const prongGeo = makeRoundedBox(0.055 * S, 0.095 * S, 0.14 * S, 0.012 * S, 1, 2.4);
    for (let p = 0; p < 3; p++) {
        const a = (p / 3) * Math.PI * 2;
        const prong = makeMesh(`orb_gyro_emitter_${p + 1}`, prongGeo, matSteel);
        prong.position.set(Math.cos(a) * (L.rGyro * 0.92), Math.sin(a) * (L.rGyro * 0.92), 0.02 * S);
        prong.rotation.z = a - Math.PI * 0.5;
        rotorPivot.add(prong);
    }
    prongGeo.dispose();

    // Heavy Muzzle Accelerator Crown
    const muzzleOuter = makePolygonPts(8, L.rCoil * 1.12, Math.PI / 8, false);
    const muzzleHole = makePolygonPts(8, L.rCoil * 0.58, Math.PI / 8, true);
    const muzzleCrownGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(muzzleOuter, 0.18 * S, 0.02 * S, { axis: 'z', bevelSegments: 2, holes: [muzzleHole] })
    );
    const muzzleCrown = markNamedPart(makeMesh('orb_muzzle_crown', muzzleCrownGeo, matFrame));
    muzzleCrown.position.set(0, 0, L.barrelL + 0.04 * S);
    recoilPivot.add(muzzleCrown);
    muzzleCrownGeo.dispose();

    const muzzleGlowGeo = new THREE.TorusGeometry(L.rCoil * 0.62, 0.022 * S, 8, lodSeg(16, 12));
    const muzzleGlow = makeMesh('orb_muzzle_charge_ring', muzzleGlowGeo, matGlow, false);
    muzzleGlow.position.set(0, 0, L.barrelL + 0.125 * S);
    recoilPivot.add(muzzleGlow);
    muzzleGlowGeo.dispose();

    const brakeProngGeo = makeRoundedBox(0.075 * S, 0.065 * S, 0.24 * S, 0.014 * S, 1, 2.45);
    for (let b = 0; b < 4; b++) {
        const a = Math.PI * 0.25 + b * Math.PI * 0.5;
        const brake = makeMesh(`orb_muzzle_prong_${b + 1}`, brakeProngGeo, matSteel);
        brake.position.set(Math.cos(a) * (L.rCoil * 0.86), Math.sin(a) * (L.rCoil * 0.86), L.barrelL + 0.14 * S);
        brake.rotation.z = a;
        recoilPivot.add(brake);
    }
    brakeProngGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelL + 0.22 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-(L.rPlinth * 0.88 + 0.26 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPlinth * 0.88 + 0.26 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthTier], { name: 'col_orbital_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, bustle, sensorPod, capDrum], { name: 'col_orbital_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([breechMesh, spineGlow, muzzleCrown], { name: 'col_orbital_barrel', type: 'box', parentNode: barrelPitchOffset, layer: 'mechanism' });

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