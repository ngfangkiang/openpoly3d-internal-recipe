// Asset: naval_coastal_defense_gun | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> recoil)
// Features: Octagonal concrete barbette, geared slew ring, sloped naval gunhouse, single/twin barrels, rangefinder & radar.

export const meta = {
    id: 'naval_coastal_defense_gun',
    name: 'Naval Coastal Defense Gun',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_turret', 'elevating_barrel', 'recoil_slide', 'artillery_emplacement'],
    sceneTags: ['naval', 'coastal', 'defense', 'gun', 'turret', 'artillery', 'military', 'bunker', 'cannon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'battleship_gray', options: ['battleship_gray', 'coastal_olive', 'arctic_dazzle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin'] },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasRangefinder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Battleship Gray Twin Battery',
            values: { colorway: 'battleship_gray', accentColor: '', barrelCount: 'twin', barrelLength: 1.0, hasRangefinder: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single Casemate',
            values: { colorway: 'coastal_olive', accentColor: '', barrelCount: 'single', barrelLength: 0.85, hasRangefinder: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Long-Range Battery',
            values: { colorway: 'battleship_gray', accentColor: '#FF9E2C', barrelCount: 'twin', barrelLength: 1.25, hasRangefinder: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Fire-Control Active',
            values: { colorway: 'battleship_gray', accentColor: '#00E5FF', barrelCount: 'twin', barrelLength: 1.05, hasRangefinder: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arctic Long-Barrel Single',
            values: { colorway: 'arctic_dazzle', accentColor: '#FF3B6B', barrelCount: 'single', barrelLength: 1.15, hasRangefinder: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['coastal_radar_station', 'armored_ammo_bunker', 'naval_searchlight_tower', 'harbor_patrol_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['battleship_gray', 'coastal_olive', 'arctic_dazzle'], 'battleship_gray');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCount = pick(options.barrelCount, ['single', 'twin'], 'twin');
    const barrelLength = clamp(options.barrelLength, 0.85, 1.25, 1.0);
    const hasRangefinder = options.hasRangefinder !== undefined ? Boolean(options.hasRangefinder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCount, barrelLength, hasRangefinder, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        battleship_gray: {
            armor: '#636E7B', trim: '#39414C', barrel: '#8E9AA8', brass: '#D4A24C',
            concrete: '#7C8288', rubber: '#2B3038', glow: '#FF9E2C', stripe: '#D4A24C'
        },
        coastal_olive: {
            armor: '#55664C', trim: '#323B2F', barrel: '#7C8778', brass: '#C9973E',
            concrete: '#827E74', rubber: '#262A26', glow: '#FF9E2C', stripe: '#E2C285'
        },
        arctic_dazzle: {
            armor: '#C2CDD8', trim: '#414C5A', barrel: '#9BA8B6', brass: '#D4A24C',
            concrete: '#8A949E', rubber: '#2E343D', glow: '#00E5FF', stripe: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.battleship_gray;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        plinthH: 0.42 * S,
        rBarbette: 1.14 * S,
        barbetteH: 0.50 * S,
        slewY: 0.94 * S,
        rGearOuter: 1.12 * S,
        rGearInner: 1.03 * S,
        turretW: 1.64 * S,
        turretH: 0.94 * S,
        turretFrontZ: 0.88 * S,
        turretRearZ: -1.18 * S,
        trunnionY: 0.44 * S,
        trunnionZ: 0.62 * S,
        barrelLen: 2.35 * barrelLength * S,
        rBarrelBase: (barrelCount === 'twin' ? 0.135 : 0.165) * S,
        rBarrelMuzzle: (barrelCount === 'twin' ? 0.088 : 0.108) * S,
        barrelSpreadX: barrelCount === 'twin' ? 0.28 * S : 0,
        recoilStroke: 0.34 * S,
        isTwin: barrelCount === 'twin' ? 1 : 0,
        hasRf: hasRangefinder ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matConcrete = makeMat('mat_gun_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matArmor = makeMat('mat_gun_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gun_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matBarrel = makeMat('mat_gun_barrel', 'metal_hardware', {
        color: pal.barrel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_gun_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSlew = makeMat('mat_gun_slew', 'metal_hardware', {
        color: '#4E5764', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_gun_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_gun_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.65, depthWrite: false
    });
    const matGlow = makeMat('mat_gun_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_gun_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 18, w - 32, 18);
        ctx2d.fillRect(16, h - 36, w - 32, 18);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 124px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(barrelCount === 'twin' ? 'B-04' : 'C-01', w * 0.5, h * 0.52, w - 48);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.10 });

    const matGauge = makeCanvasDecal('mat_gun_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.7);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.battleship_gray;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gun_armor) matByName.mat_gun_armor.color.set(p.armor);
        if (matByName.mat_gun_trim) matByName.mat_gun_trim.color.set(p.trim);
        if (matByName.mat_gun_barrel) matByName.mat_gun_barrel.color.set(p.barrel);
        if (matByName.mat_gun_brass) matByName.mat_gun_brass.color.set(p.brass);
        if (matByName.mat_gun_concrete) matByName.mat_gun_concrete.color.set(p.concrete);
        if (matByName.mat_gun_rubber) matByName.mat_gun_rubber.color.set(p.rubber);
        if (matByName.mat_gun_beacon) {
            matByName.mat_gun_beacon.color.set(g);
            setDayEmissive(matByName.mat_gun_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gun_beacon, g, 1.65);
        }
    });

    // --- 1. Static Octagonal Concrete Barbette & Lower Emplacement (strictly below slewY) ---
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.78],
        [L.rPlinth - 0.10 * S, L.plinthH], [0, L.plinthH]
    ], 8);
    const plinthMesh = markNamedPart(makeMesh('gun_concrete_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const buttressGeo = makeRoundedBox(0.22 * S, L.plinthH * 0.86, 0.32 * S, 0.025 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.036 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]], 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const b = makeMesh(`gun_plinth_buttress_${i + 1}`, buttressGeo, matConcrete);
        b.position.set(Math.sin(ang) * (L.rPlinth - 0.14 * S), L.plinthH * 0.42, Math.cos(ang) * (L.rPlinth - 0.14 * S));
        b.rotation.y = ang;
        animGroup.add(b);

        const anchor = makeMesh(`gun_anchor_bolt_${i + 1}`, boltGeo, matTrim);
        anchor.position.set(Math.sin(ang) * (L.rBarbette + 0.22 * S), L.plinthH - 0.008 * S, Math.cos(ang) * (L.rBarbette + 0.22 * S));
        animGroup.add(anchor);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const barbetteGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rBarbette + 0.08 * S, L.plinthH - 0.02 * S],
        [L.rBarbette + 0.08 * S, L.plinthH + 0.08 * S],
        [L.rBarbette, L.plinthH + 0.10 * S],
        [L.rBarbette, L.slewY - 0.06 * S],
        [L.rBarbette + 0.04 * S, L.slewY - 0.02 * S],
        [0, L.slewY - 0.02 * S]
    ], 24);
    const barbetteMesh = markNamedPart(makeMesh('gun_barbette_drum', barbetteGeo, matArmor));
    animGroup.add(barbetteMesh);
    barbetteGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(28, L.rGearOuter, L.rGearInner, 0.48), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('gun_slew_ring', slewGearGeo, matSlew));
    slewGear.position.set(0, L.slewY - 0.04 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // Rear lower bunker access hatch (below slewY)
    const rearDoor = makeMesh('gun_barbette_hatch', makeRecessedPanel(0.46 * S, 0.42 * S, 0.16 * S, 0.06 * S, 0.06 * S, 0.014 * S, { upAxis: '-z' }), matTrim);
    rearDoor.position.set(0, L.plinthH + 0.21 * S, -(L.rBarbette + 0.04 * S));
    animGroup.add(rearDoor);

    // Side hydraulic junction box + circular pressure gauge + pipe port (strictly below slewY)
    const hydBox = makeMesh('gun_hyd_box', makeRoundedBox(0.24 * S, 0.34 * S, 0.36 * S, 0.022 * S, 2, 2.4), matTrim);
    hydBox.position.set(L.rBarbette + 0.06 * S, L.plinthH + 0.20 * S, 0);
    animGroup.add(hydBox);

    const gaugeDialGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.036 * S], [0.082 * S, 0.044 * S], [0, 0.044 * S]], 16);
    gaugeDialGeo.rotateZ(-Math.PI * 0.5);
    const gaugeDial = makeMesh('gun_hyd_gauge_body', gaugeDialGeo, matBrass);
    gaugeDial.position.set(L.rBarbette + 0.175 * S, L.plinthH + 0.24 * S, 0.06 * S);
    animGroup.add(gaugeDial);
    gaugeDialGeo.dispose();
    mountSurfaceDecal('gun_hyd_gauge_face', gaugeDial, matGauge, [0.145 * S, 0.145 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([[0.065 * S, 0], [0.12 * S, 0], [0.12 * S, 0.032 * S], [0.09 * S, 0.032 * S], [0.09 * S, 0.16 * S], [0.065 * S, 0.16 * S]], 14);
    flangeGeo.rotateZ(-Math.PI * 0.5);
    const pipePort = makeMesh('gun_hyd_pipe_port', flangeGeo, matTrim);
    pipePort.position.set(L.rBarbette + 0.16 * S, L.plinthH + 0.16 * S, -0.09 * S);
    animGroup.add(pipePort);
    flangeGeo.dispose();

    // --- 2. Rotating Turret Assembly (`turret_yaw_pivot`) ---
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    // Turret base collar skirt
    const skirtGeo = makeLatheProfile([
        [0, 0], [L.rBarbette + 0.02 * S, 0], [L.rBarbette + 0.02 * S, 0.09 * S], [0, 0.09 * S]
    ], 24);
    turretYaw.add(makeMesh('gun_turret_skirt', skirtGeo, matTrim));
    skirtGeo.dispose();

    // Main sloped naval armored gunhouse (side profile extruded along X; u -> +Z, v -> +Y)
    const hullProfile = [
        [L.turretRearZ, 0.08 * S],
        [L.turretFrontZ, 0.08 * S],
        [L.turretFrontZ - 0.18 * S, 0.72 * S],
        [L.turretFrontZ - 0.44 * S, L.turretH],
        [L.turretRearZ + 0.16 * S, L.turretH],
        [L.turretRearZ - 0.08 * S, 0.66 * S]
    ];
    const gunhouseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hullProfile, L.turretW, 0.045 * S, {
        axis: 'x', bevelSegments: 2, cornerRadius: 0.04 * S
    }));
    const gunhouse = markNamedPart(makeMesh('gun_turret_house', gunhouseGeo, matArmor));
    turretYaw.add(gunhouse);
    gunhouseGeo.dispose();

    // Side applique armor cheeks & chunky rivets
    const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.56 * S, 1.48 * S, 0.022 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`gun_side_armor_${sideTag}`, sidePlateGeo, matArmor);
        plate.position.set(sgn * (L.turretW * 0.5 + 0.03 * S), 0.42 * S, -0.14 * S);
        turretYaw.add(plate);

        for (let r = 0; r < 4; r++) {
            const rv = makeMesh(`gun_side_rivet_${sideTag}_${r + 1}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.turretW * 0.5 + 0.072 * S), 0.60 * S, -0.68 * S + r * 0.36 * S);
            turretYaw.add(rv);
        }
    }
    sidePlateGeo.dispose();

    // Tactical turret ID decals on roof (+Y) and left cheek (+X)
    mountSurfaceDecal('gun_roof_stencil', gunhouse, matStencil, [0.84 * S, 0.42 * S], {
        face: '+y', offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });
    mountSurfaceDecal('gun_cheek_stencil', gunhouse, matStencil, [0.76 * S, 0.38 * S], {
        face: '+x', offsetUV: [-0.14 * S, 0.02 * S], surfaceOffset: 0.048 * S, parent: turretYaw
    });

    // Armored roof structural ribs & 4 brass lifting eyebolts (top-down polish)
    const roofRibGeo = makeRoundedBox(L.turretW * 0.86, 0.042 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const rib = makeMesh(`gun_roof_rib_${k + 1}`, roofRibGeo, matTrim);
        rib.position.set(0, L.turretH + 0.052 * S, -0.78 * S + k * 0.42 * S);
        turretYaw.add(rib);
    }
    roofRibGeo.dispose();

    const eyeGeo = new THREE.TorusGeometry(0.046 * S, 0.014 * S, 8, 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const eye = makeMesh(`gun_lift_eye_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, eyeGeo, matBrass);
            eye.position.set(sx * 0.62 * S, L.turretH + 0.068 * S, sz > 0 ? 0.24 * S : -0.84 * S);
            turretYaw.add(eye);
        }
    }
    eyeGeo.dispose();

    // Hero Asymmetry: Commander's armored observation cupola on Left roof (+X)
    const cupolaGeo = makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.28 * S, 0.19 * S], [0.23 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const cupola = markNamedPart(makeMesh('gun_commander_cupola', cupolaGeo, matArmor));
    cupola.position.set(0.38 * S, L.turretH + 0.02 * S, -0.36 * S);
    turretYaw.add(cupola);
    cupolaGeo.dispose();

    const periscopeHood = makeMesh('gun_periscope_hood', makeRoundedBox(0.18 * S, 0.09 * S, 0.14 * S, 0.018 * S, 1, 2.4), matTrim);
    periscopeHood.position.set(0.38 * S, L.turretH + 0.26 * S, -0.26 * S);
    turretYaw.add(periscopeHood);

    const periscopeGlass = makeMesh('gun_periscope_glass', makeRoundedBox(0.14 * S, 0.05 * S, 0.03 * S, 0.008 * S, 1, 2.4), matGlass, false);
    periscopeGlass.position.set(0.38 * S, L.turretH + 0.26 * S, -0.19 * S);
    turretYaw.add(periscopeGlass);

    // Hero Asymmetry: Armored ventilator exhaust stack & whip comms antenna on Right roof (-X)
    const ventStack = makeMesh('gun_exhaust_vent', makeRoundedBox(0.24 * S, 0.20 * S, 0.30 * S, 0.024 * S, 2, 2.4), matTrim);
    ventStack.position.set(-0.44 * S, L.turretH + 0.09 * S, -0.44 * S);
    turretYaw.add(ventStack);

    const antBase = makeMesh('gun_antenna_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.05 * S, 0.12 * S], [0, 0.12 * S]], 10), matBrass);
    antBase.position.set(-0.56 * S, L.turretH + 0.03 * S, -0.78 * S);
    turretYaw.add(antBase);
    const antMast = makeStrutBetween('gun_antenna_mast', [-0.56 * S, L.turretH + 0.12 * S, -0.78 * S], [-0.58 * S, L.turretH + 0.88 * S, -0.86 * S], [0.020 * S, 0.008 * S], matTrim, { embed: 0.02 * S, parent: turretYaw });

    // Rear bustle counterweight detailing (back-3/4 polish: recessed louvers, ammo hatch, wheel, beacon)
    const louverGeo = makeRecessedPanel(0.42 * S, 0.28 * S, 0.10 * S, 0.05 * S, 0.05 * S, 0.012 * S, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const lv = makeMesh(`gun_bustle_louver_${sgn > 0 ? 'l' : 'r'}`, louverGeo, matTrim);
        lv.position.set(sgn * 0.44 * S, 0.56 * S, L.turretRearZ - 0.05 * S);
        turretYaw.add(lv);
    }
    louverGeo.dispose();

    const rearHatch = makeMesh('gun_bustle_hatch', makeRoundedBox(0.46 * S, 0.36 * S, 0.08 * S, 0.020 * S, 2, 2.4), matArmor);
    rearHatch.position.set(0, 0.32 * S, L.turretRearZ - 0.03 * S);
    turretYaw.add(rearHatch);

    const hatchWheelGeo = new THREE.TorusGeometry(0.085 * S, 0.016 * S, 8, 14);
    const hatchWheel = makeMesh('gun_bustle_hatch_wheel', hatchWheelGeo, matBrass);
    hatchWheel.position.set(0, 0.32 * S, L.turretRearZ - 0.082 * S);
    turretYaw.add(hatchWheel);
    hatchWheelGeo.dispose();

    // Night status beacon on rear roof edge (<= 10% emissive accent)
    const beaconBase = makeMesh('gun_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.055 * S, 0.05 * S], [0, 0.05 * S]], 10), matTrim);
    beaconBase.position.set(-0.22 * S, L.turretH + 0.03 * S, -0.88 * S);
    const beaconBulb = makeMesh('gun_status_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(-0.22 * S, L.turretH + 0.105 * S, -0.88 * S);
    turretYaw.add(beaconBase, beaconBulb);

    // Optional Stereoscopic Optical Rangefinder Ears & Rotating Fire-Control Radar
    if (hasRangefinder) {
        const rfEarGeo = makeLatheProfile([
            [0, 0], [0.145 * S, 0], [0.145 * S, 0.38 * S], [0.115 * S, 0.44 * S], [0, 0.44 * S]
        ], 14);
        const rfHoodGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.020 * S, 1, 2.4);
        const rfLensGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0, 0.03 * S]], 12);
        rfLensGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const ear = makeMesh(`gun_rangefinder_ear_${sideTag}`, rfEarGeo, matArmor);
            ear.rotation.z = -sgn * Math.PI * 0.5;
            ear.position.set(sgn * (L.turretW * 0.5 - 0.04 * S), 0.72 * S, -0.44 * S);
            turretYaw.add(ear);

            const hood = makeMesh(`gun_rangefinder_hood_${sideTag}`, rfHoodGeo, matTrim);
            hood.position.set(sgn * (L.turretW * 0.5 + 0.34 * S), 0.72 * S, -0.36 * S);
            turretYaw.add(hood);

            const lens = makeMesh(`gun_rangefinder_lens_${sideTag}`, rfLensGeo, matGlass, false);
            lens.position.set(sgn * (L.turretW * 0.5 + 0.34 * S), 0.72 * S, -0.275 * S);
            turretYaw.add(lens);
        }
        rfEarGeo.dispose();
        rfHoodGeo.dispose();
        rfLensGeo.dispose();

        // Rotating Fire-Control Radar mounted atop commander cupola (`rotor_pivot`)
        const radarMast = makeMesh('gun_radar_mast', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.24 * S], [0, 0.24 * S]], 10), matTrim);
        radarMast.position.set(0.38 * S, L.turretH + 0.22 * S, -0.40 * S);
        turretYaw.add(radarMast);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0.38 * S, L.turretH + 0.46 * S, -0.40 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const radarBar = makeMesh('gun_radar_array', makeRoundedBox(0.62 * S, 0.14 * S, 0.08 * S, 0.020 * S, 2, 2.4), matArmor);
        const radarFeed = makeMesh('gun_radar_feed', makeRoundedBox(0.10 * S, 0.08 * S, 0.14 * S, 0.015 * S, 1, 2.4), matBrass);
        radarFeed.position.set(0, 0, 0.07 * S);
        radarPivot.add(radarBar, radarFeed);
    }

    // --- 3. Elevating Barrel Assembly (`barrel_pitch_pivot` -> `barrel_pitch_offset` -> `recoil_pivot`) ---
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));
    const barrelPitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-0.14, 0, 0] });

    // Armored mantlet cradle & rubber/canvas blast bags
    const mantletW = barrelCount === 'twin' ? 0.96 * S : 0.60 * S;
    const mantlet = markNamedPart(makeMesh('gun_mantlet_shield', bakeConvexEdgeHighlight(makeRoundedBox(mantletW, 0.42 * S, 0.34 * S, 0.036 * S, 2, 2.4)), matTrim));
    mantlet.position.set(0, 0, 0.14 * S);
    barrelPitchOffset.add(mantlet);

    const barrelOffsetsX = barrelCount === 'twin' ? [-L.barrelSpreadX, L.barrelSpreadX] : [0];
    const bagGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase * 1.48, 0], [L.rBarrelBase * 1.38, 0.12 * S],
        [L.rBarrelBase * 1.18, 0.24 * S], [0, 0.24 * S]
    ], 14);
    bagGeo.rotateX(Math.PI * 0.5);
    for (const [idx, bx] of barrelOffsetsX.entries()) {
        const bag = makeMesh(`gun_blast_bag_${idx + 1}`, bagGeo, matRubber);
        bag.position.set(bx, 0, 0.22 * S);
        barrelPitchOffset.add(bag);
    }
    bagGeo.dispose();

    // Prismatic recoil slide (`recoil_pivot`)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0.34 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ',
        axes: ['z'], slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Multi-stage stepped naval gun barrel profile (watertight with recessed bore)
    const bLen = L.barrelLen;
    const r0 = L.rBarrelBase;
    const rM = L.rBarrelMuzzle;
    const barrelGeo = makeLatheProfile([
        [0, -0.18 * S],
        [r0 * 1.12, -0.18 * S],
        [r0 * 1.12, bLen * 0.30],
        [r0 * 0.94, bLen * 0.34],
        [r0 * 0.88, bLen * 0.62],
        [rM * 1.08, bLen * 0.65],
        [rM, bLen * 0.94],
        [rM * 1.24, bLen * 0.96],
        [rM * 1.24, bLen],
        [rM * 0.66, bLen],
        [rM * 0.66, bLen - 0.18 * S],
        [0, bLen - 0.18 * S]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);

    const recupGeo = makeLatheProfile([
        [0, -0.06 * S], [r0 * 0.46, -0.06 * S], [r0 * 0.46, bLen * 0.34], [r0 * 0.34, bLen * 0.38], [0, bLen * 0.38]
    ], 12);
    recupGeo.rotateX(Math.PI * 0.5);

    const collarGeo = makeLatheProfile([
        [r0 * 0.92, 0], [r0 * 1.20, 0], [r0 * 1.20, 0.08 * S], [r0 * 0.92, 0.08 * S]
    ], 16);
    collarGeo.rotateX(Math.PI * 0.5);

    for (const [idx, bx] of barrelOffsetsX.entries()) {
        const tag = barrelCount === 'twin' ? (bx > 0 ? 'l' : 'r') : 'main';
        const barrelMesh = markNamedPart(makeMesh(`gun_barrel_${tag}`, barrelGeo, matBarrel));
        barrelMesh.position.set(bx, 0, 0);
        recoilPivot.add(barrelMesh);

        const recupTop = makeMesh(`gun_recuperator_top_${tag}`, recupGeo, matTrim);
        recupTop.position.set(bx, r0 * 1.22, 0);
        recoilPivot.add(recupTop);

        const brassRing = makeMesh(`gun_barrel_collar_${tag}`, collarGeo, matBrass);
        brassRing.position.set(bx, 0, bLen * 0.28);
        recoilPivot.add(brassRing);

        if (barrelCount === 'single') {
            const recupBot = makeMesh('gun_recuperator_bot_main', recupGeo, matTrim);
            recupBot.position.set(0, -r0 * 1.22, 0);
            recoilPivot.add(recupBot);
        }
    }
    barrelGeo.dispose();
    recupGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    // --- 4. Sockets & Analytical Colliders ---
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    if (barrelCount === 'twin') {
        addSocket('turret_muzzle_l', recoilPivot, [L.barrelSpreadX, 0, L.barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
        addSocket('turret_muzzle_r', recoilPivot, [-L.barrelSpreadX, 0, L.barrelLen], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    }
    addSocket('port_a', animGroup, [L.rBarbette + 0.32 * S, L.plinthH + 0.16 * S, -0.09 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, barbetteMesh], { name: 'col_barbette_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gunhouse, { name: 'col_turret_house', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_barrel_assembly', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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