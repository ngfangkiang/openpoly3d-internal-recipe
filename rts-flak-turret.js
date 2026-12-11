// Asset: rts_flak_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Fortified octagonal AA flak emplacement with 360° slew ring, twin/quad recoiling autocannons, and rotating radar array.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + optional rotor_pivot).

export const meta = {
    id: 'rts_flak_turret',
    name: 'RTS Flak Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'anti_air', 'night_beacons'],
    sceneTags: ['rts', 'turret', 'flak', 'anti_air', 'defense', 'military', 'bunker', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_olive', options: ['allied_olive', 'desert_sand', 'arctic_slate', 'crimson_guard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelConfig: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        elevationDeg: { type: 'number', group: 'proportion', default: 24, min: 0, max: 50, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Allied Quad Flak', values: { colorway: 'allied_olive', accentColor: '', barrelConfig: 'quad', hasRadarArray: true, elevationDeg: 24, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Desert Twin Outpost', values: { colorway: 'desert_sand', accentColor: '', barrelConfig: 'twin', hasRadarArray: false, elevationDeg: 10, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Guard Battery', values: { colorway: 'crimson_guard', accentColor: '', barrelConfig: 'quad', hasRadarArray: true, elevationDeg: 38, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Arctic Night Watch', values: { colorway: 'arctic_slate', accentColor: '#00E5FF', barrelConfig: 'quad', hasRadarArray: true, elevationDeg: 30, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Radar Twin Sentinel', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelConfig: 'twin', hasRadarArray: true, elevationDeg: 18, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_radar_dome', 'rts_power_generator', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_olive', 'desert_sand', 'arctic_slate', 'crimson_guard'], 'allied_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelConfig = pick(options.barrelConfig, ['twin', 'quad'], 'quad');
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const elevationDeg = clamp(options.elevationDeg, 0, 50, 24);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelConfig, hasRadarArray, elevationDeg, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_olive: { armor: '#4C6148', trim: '#343C44', concrete: '#727A84', accent: '#E5A93C', glow: '#3FB950', stripe: '#E5A93C' },
        desert_sand: { armor: '#B9986B', trim: '#4B433A', concrete: '#8A8072', accent: '#D67B28', glow: '#FF9E2C', stripe: '#3A322A' },
        arctic_slate: { armor: '#7C8E9E', trim: '#323B46', concrete: '#8B96A2', accent: '#36B8E0', glow: '#00E5FF', stripe: '#2D3844' },
        crimson_guard: { armor: '#8A343C', trim: '#2E323A', concrete: '#646A74', accent: '#E8B24A', glow: '#FF3B6B', stripe: '#E8B24A' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const elevRad = THREE.MathUtils.degToRad(elevationDeg);
    const isQuad = barrelConfig === 'quad';

    const L = strictLayout({
        S,
        rPlinth: 1.98 * S,
        plinthH: 0.34 * S,
        plinthRimH: 0.14 * S,
        bunkerW: 2.36 * S,
        bunkerH: 1.44 * S,
        bunkerD: 2.36 * S,
        slewY: 1.84 * S,
        rSlew: 0.96 * S,
        yawPivotY: 1.96 * S,
        turretW: 1.88 * S,
        turretH: 0.88 * S,
        turretD: 1.96 * S,
        trunnionY: 0.56 * S,
        trunnionZ: 0.34 * S,
        barrelLen: 2.08 * S,
        rBarrel: 0.095 * S,
        rDrum: 0.32 * S,
        rGauge: 0.14 * S,
        rRadar: 0.44 * S,
        recoilStroke: 0.26 * S
    });

    const matConcrete = makeMat('mat_flak_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_flak_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.42, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_flak_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_flak_steel', 'metal_hardware', {
        color: '#B4C0CC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSlew = makeMat('mat_flak_slew', 'metal_hardware', {
        color: '#464E58', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_flak_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_flak_rubber', 'secondary_trim', {
        color: '#282C32', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_flak_glass', 'glass_clear', {
        color: '#7FD0F0', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_flak_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flak_armor) matByName.mat_flak_armor.color.set(p.armor);
        if (matByName.mat_flak_trim) matByName.mat_flak_trim.color.set(p.trim);
        if (matByName.mat_flak_concrete) matByName.mat_flak_concrete.color.set(p.concrete);
        if (matByName.mat_flak_glow) {
            matByName.mat_flak_glow.color.set(g);
            setDayEmissive(matByName.mat_flak_glow, g, 0.28);
            setNightEmissive(matByName.mat_flak_glow, g, 1.55);
        }
    });

    // ---- 1. Reinforced Octagonal Plinth & Armored Bunker Pedestal ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('flak_plinth_base', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const octRimPts = octPts.map(([x, z]) => [x * 0.88, z * 0.88]);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octRimPts, L.plinthRimH, 0.03 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthRim = markNamedPart(makeMesh('flak_plinth_rim', rimGeo, matTrim));
    plinthRim.position.set(0, L.plinthH + L.plinthRimH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthRim);
    rimGeo.dispose();

    const bunkerBaseY = L.plinthH + L.plinthRimH - 0.03 * S;
    const bunkerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.16 * S, 2, 2.45, 0.84));
    const bunker = markNamedPart(makeMesh('flak_bunker_pedestal', bunkerGeo, matConcrete));
    bunker.position.set(0, bunkerBaseY + L.bunkerH * 0.5, 0);
    animGroup.add(bunker);
    bunkerGeo.dispose();

    const deckCollar = makeMesh('flak_bunker_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.88, 0.14 * S, L.bunkerD * 0.88, 0.08 * S, 2, 2.5)), matArmor);
    deckCollar.position.set(0, bunkerBaseY + L.bunkerH - 0.04 * S, 0);
    animGroup.add(deckCollar);

    // 4 heavy corner armor buttresses embedded cleanly into plinth and bunker
    const buttressPts = [[-0.22 * S, 0], [0.28 * S, 0], [0.10 * S, L.bunkerH * 0.82], [-0.22 * S, L.bunkerH * 0.82]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.34 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const rib = makeMesh(`flak_corner_buttress_${i + 1}`, buttressGeo, matArmor);
        rib.position.set(Math.cos(ang) * 1.18 * S, bunkerBaseY - 0.02 * S, Math.sin(ang) * 1.18 * S);
        rib.rotation.y = -ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    // 4 plinth anchor bollards clamped inside plinth footprint
    const bollardGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.08 * S, 0.11 * S], [0.08 * S, 0.22 * S], [0.10 * S, 0.25 * S], [0.09 * S, 0.29 * S], [0, 0.29 * S]], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.5);
        const bol = makeMesh(`flak_plinth_bollard_${i + 1}`, bollardGeo, matBrass);
        bol.position.set(Math.cos(ang) * (L.rPlinth * 0.78), L.plinthH - 0.015 * S, Math.sin(ang) * (L.rPlinth * 0.78));
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // Recessed armored access hatch on front (+Z) face of tapered bunker (proud of tapered wall)
    const hatchMesh = markNamedPart(makeMesh('flak_access_hatch', makeRecessedPanel(0.96 * S, 0.82 * S, 0.20 * S, 0.10 * S, 0.09 * S, 0.018 * S), matTrim));
    mountOnBounds(hatchMesh, bunker, '+z', 0.015 * S, [0, -0.10 * S, 0], animGroup);

    const hatchHandle = makeMesh('flak_hatch_handle', makeRoundedBox(0.28 * S, 0.055 * S, 0.07 * S, 0.015 * S, 1, 2.5), matSteel);
    hatchHandle.position.set(0.22 * S, hatchMesh.position.y, hatchMesh.position.z + 0.075 * S);
    animGroup.add(hatchHandle);

    const matStencil = makeCanvasDecal('mat_flak_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        for (let i = -h; i < w + h; i += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 68);
            ctx2d.lineTo(i + 24, h - 68);
            ctx2d.lineTo(i + 54, h);
            ctx2d.lineTo(i + 30, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 102);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AA-04', w * 0.5, h * 0.36, w - 64);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 36px sans-serif';
        ctx2d.fillText('FLAK BATTERY', w * 0.5, h * 0.60, w - 64);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('flak_hatch_stencil', hatchMesh, matStencil, [0.72 * S, 0.54 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear bunker exhaust grilles (-Z face for back_34 richness)
    const ventGeo = makeRecessedPanel(0.54 * S, 0.42 * S, 0.14 * S, 0.06 * S, 0.06 * S, 0.012 * S, { upAxis: '-z' });
    for (const sx of [-1, 1]) {
        const vent = makeMesh(`flak_rear_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        mountOnBounds(vent, bunker, '-z', 0.015 * S, [sx * 0.42 * S, 0.06 * S, 0], animGroup);
    }
    ventGeo.dispose();

    // ---- 2. Asymmetric Static Base Ancillaries (Strictly Below yawPivotY - 0.14*S & Inside Plinth) ----
    const pwrBoxW = 0.62 * S, pwrBoxH = 0.78 * S, pwrBoxD = 0.54 * S;
    const pwrBox = markNamedPart(makeMesh('flak_power_condenser', bakeConvexEdgeHighlight(makeRoundedBox(pwrBoxW, pwrBoxH, pwrBoxD, 0.05 * S, 2, 2.5)), matTrim));
    pwrBox.position.set(-1.30 * S, L.plinthH + pwrBoxH * 0.5 - 0.02 * S, -0.32 * S);
    animGroup.add(pwrBox);

    const finGeo = makeRoundedBox(0.06 * S, 0.52 * S, 0.40 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`flak_condenser_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(pwrBox.position.x - pwrBoxW * 0.48 - 0.015 * S, pwrBox.position.y - 0.04 * S, pwrBox.position.z + (f - 1) * 0.14 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const gaugeHousing = makeMesh('flak_condenser_gauge_body', makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.90, 0.075 * S], [0, 0.075 * S]], 16), matBrass);
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(pwrBox.position.x, pwrBox.position.y + 0.16 * S, pwrBox.position.z + pwrBoxD * 0.5 - 0.01 * S);
    animGroup.add(gaugeHousing);

    const matGauge = makeCanvasDecal('mat_flak_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.6); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('flak_condenser_gauge_face', gaugeHousing, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const pipeFlange = makeMesh('flak_power_port_flange', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.04 * S], [0.095 * S, 0.04 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]], 12), matSteel);
    pipeFlange.rotation.z = Math.PI * 0.5;
    pipeFlange.position.set(pwrBox.position.x - pwrBoxW * 0.5 + 0.01 * S, L.plinthH + 0.26 * S, pwrBox.position.z);
    animGroup.add(pipeFlange);

    const conduitPts = [
        [pwrBox.position.x + pwrBoxW * 0.42, pwrBox.position.y + 0.18 * S, pwrBox.position.z],
        [pwrBox.position.x + pwrBoxW * 0.72, pwrBox.position.y + 0.24 * S, pwrBox.position.z + 0.10 * S],
        [-0.95 * S, pwrBox.position.y + 0.16 * S, pwrBox.position.z + 0.12 * S]
    ];
    const conduit = makeMesh('flak_power_conduit', makeTaperedTube(conduitPts, 0.055 * S, 12, 8), matRubber);
    animGroup.add(conduit);

    // Opposite-side armored ammo crates (asymmetric counterweight, clamped inside plinth)
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.38 * S, 0.03 * S, 2, 2.5));
    const crate1 = markNamedPart(makeMesh('flak_ammo_crate_1', crateGeo, matArmor));
    crate1.position.set(1.26 * S, L.plinthH + 0.16 * S, 0.36 * S);
    crate1.rotation.y = -0.32;
    const crate2 = makeMesh('flak_ammo_crate_2', crateGeo, matTrim);
    crate2.position.set(1.22 * S, L.plinthH + 0.48 * S, 0.34 * S);
    crate2.rotation.y = -0.18;
    animGroup.add(crate1, crate2);
    crateGeo.dispose();

    // ---- 3. Toothed Slew Ring (radial_y AO for clean 360° rotation) ----
    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.90, 0.5), 0.14 * S, 0.016 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('flak_slew_ring', slewGeo, matSlew));
    slewRing.position.set(0, L.slewY, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    // ---- 4. 360° Turret Yaw Assembly (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turntableGeo = makeLatheProfile([[0, -0.06 * S], [L.rSlew * 0.96, -0.06 * S], [L.rSlew * 0.96, 0.10 * S], [L.rSlew * 0.88, 0.14 * S], [0, 0.14 * S]], 20);
    turretYawPivot.add(markNamedPart(makeMesh('flak_turret_deck', turntableGeo, matSlew)));
    turntableGeo.dispose();

    const turretBody = markNamedPart(makeMesh('flak_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.12 * S, 2, 2.45, 0.88)), matArmor));
    turretBody.position.set(0, 0.52 * S, -0.10 * S);
    turretYawPivot.add(turretBody);

    // Rear counterweight ammo bustle with cooling louvers (back_34 detail)
    const bustle = markNamedPart(makeMesh('flak_turret_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.62 * S, 0.72 * S, 0.08 * S, 2, 2.5, 0.92)), matTrim));
    bustle.position.set(0, 0.54 * S, -1.16 * S);
    turretYawPivot.add(bustle);

    const bustleVentGeo = makeRecessedPanel(0.46 * S, 0.34 * S, 0.12 * S, 0.05 * S, 0.05 * S, 0.01 * S, { upAxis: '-z' });
    for (const sx of [-1, 1]) {
        const bv = makeMesh(`flak_bustle_vent_${sx > 0 ? 'l' : 'r'}`, bustleVentGeo, matSteel);
        bv.position.set(sx * 0.38 * S, 0.56 * S, -1.50 * S);
        turretYawPivot.add(bv);
    }
    bustleVentGeo.dispose();

    // Sloped side cheek armor plates + twin forward trunnion cheeks
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.66 * S, 1.48 * S, 0.05 * S, 2, 2.45));
    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.68 * S, 0.78 * S, 0.05 * S, 2, 2.5));
    const trunnionCapGeo = makeLatheProfile([[0, -0.06 * S], [0.18 * S, -0.06 * S], [0.18 * S, 0.06 * S], [0.12 * S, 0.09 * S], [0, 0.09 * S]], 12);
    trunnionCapGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = makeMesh(`flak_cheek_armor_${tag}`, cheekGeo, matTrim);
        cheek.position.set(sx * (L.turretW * 0.5 + 0.04 * S), 0.50 * S, -0.14 * S);
        cheek.rotation.z = sx * 0.18;
        turretYawPivot.add(cheek);

        const trun = makeMesh(`flak_trunnion_cheek_${tag}`, trunnionGeo, matArmor);
        trun.position.set(sx * 0.72 * S, L.trunnionY - 0.06 * S, L.trunnionZ + 0.06 * S);
        turretYawPivot.add(trun);

        const cap = makeMesh(`flak_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.position.set(sx * 0.86 * S, L.trunnionY, L.trunnionZ);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose(); trunnionGeo.dispose(); trunnionCapGeo.dispose();

    // Top commander cupola + rangefinder optic dome + status beacon (top_down focal detail)
    const cupolaGeo = makeLatheProfile([[0, 0], [0.42 * S, 0], [0.42 * S, 0.14 * S], [0.36 * S, 0.22 * S], [0, 0.22 * S]], 16);
    const cupola = markNamedPart(makeMesh('flak_cupola_hatch', cupolaGeo, matTrim));
    cupola.position.set(-0.26 * S, 0.92 * S, -0.34 * S);
    turretYawPivot.add(cupola);
    cupolaGeo.dispose();

    const opticPod = markNamedPart(makeMesh('flak_optic_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.44 * S, 0.05 * S, 2, 2.5)), matArmor));
    opticPod.position.set(0.46 * S, 1.06 * S, -0.02 * S);
    const opticLens = makeMesh('flak_optic_lens', makeRoundedBox(0.24 * S, 0.16 * S, 0.08 * S, 0.02 * S, 1, 2.5), matGlass, false);
    opticLens.position.set(0.46 * S, 1.07 * S, 0.19 * S);
    const opticCore = makeMesh('flak_optic_reticle', makeRoundedBox(0.14 * S, 0.06 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    opticCore.position.set(0.46 * S, 1.07 * S, 0.15 * S);
    turretYawPivot.add(opticPod, opticLens, opticCore);

    const beaconBase = makeMesh('flak_beacon_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.06 * S], [0.065 * S, 0.09 * S], [0, 0.09 * S]], 10), matSteel);
    beaconBase.position.set(-0.56 * S, 0.84 * S, -1.24 * S);
    const beaconDome = makeMesh('flak_status_beacon', new THREE.SphereGeometry(0.075 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.56 * S, 0.96 * S, -1.24 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // Optional Rotating Side Radar Array (parented on turret_yaw_pivot so zero sweep clipping!)
    if (hasRadarArray) {
        const mast = markNamedPart(makeMesh('flak_radar_mast', makeRoundedBox(0.18 * S, 0.72 * S, 0.18 * S, 0.03 * S, 2, 2.5), matTrim));
        mast.position.set(0.68 * S, 1.12 * S, -0.88 * S);
        turretYawPivot.add(mast);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0.68 * S, 1.48 * S, -0.88 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const rHubGeo = makeLatheProfile([[0, -0.06 * S], [0.13 * S, -0.06 * S], [0.13 * S, 0.12 * S], [0.09 * S, 0.16 * S], [0, 0.16 * S]], 12);
        rotorPivot.add(makeMesh('flak_radar_hub', rHubGeo, matSlew));
        rHubGeo.dispose();

        const dishGeo = makeRoundedBox(L.rRadar * 1.9, 0.34 * S, 0.10 * S, 0.03 * S, 2, 2.4);
        const dish = markNamedPart(makeMesh('flak_radar_dish', dishGeo, matSteel));
        dish.position.set(0, 0.22 * S, 0);
        rotorPivot.add(dish);
        dishGeo.dispose();

        const barGeo = makeRoundedBox(L.rRadar * 1.72, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5);
        for (const dy of [-0.09 * S, 0.09 * S]) {
            const rib = makeMesh(`flak_radar_rib_${dy > 0 ? 'top' : 'bot'}`, barGeo, matTrim);
            rib.position.set(0, 0.22 * S + dy, 0.055 * S);
            rotorPivot.add(rib);
        }
        barGeo.dispose();

        makeStrutBetween('flak_radar_feed_arm', [0, 0.22 * S, 0.04 * S], [0, 0.22 * S, 0.24 * S], 0.022 * S, matBrass, { parent: rotorPivot, embed: 0.02 * S });
        const feedTip = makeMesh('flak_radar_beacon', new THREE.SphereGeometry(0.048 * S, 8, 8), matGlow, false);
        feedTip.position.set(0, 0.22 * S, 0.25 * S);
        rotorPivot.add(feedTip);
    }

    // ---- 5. Barrel Elevation & Recoil Assembly (barrel_pitch_pivot -> barrel_pitch_offset -> recoil_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, L.trunnionZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));

    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-elevRad, 0, 0] });

    const gunCradle = markNamedPart(makeMesh('flak_gun_cradle', bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.56 * S, 0.92 * S, 0.07 * S, 2, 2.5)), matTrim));
    gunCradle.position.set(0, 0, 0.16 * S);
    barrelPitchOffset.add(gunCradle);

    // Side-mounted rotary ammo feed drums on gun cradle
    const drumGeo = makeLatheProfile([[0, -0.14 * S], [L.rDrum, -0.14 * S], [L.rDrum, 0.14 * S], [L.rDrum * 0.85, 0.17 * S], [0, 0.17 * S]], 16);
    drumGeo.rotateZ(Math.PI * 0.5);
    const drumOffsets = isQuad ? [[-0.68 * S, 0.04 * S, -0.02 * S], [0.68 * S, 0.04 * S, -0.02 * S]] : [[-0.66 * S, 0.04 * S, -0.02 * S]];
    for (const [idx, [dx, dy, dz]] of drumOffsets.entries()) {
        const drum = markNamedPart(makeMesh(`flak_ammo_drum_${idx + 1}`, drumGeo, matArmor));
        drum.position.set(dx, dy, dz);
        barrelPitchOffset.add(drum);
        const drumBand = makeMesh(`flak_ammo_drum_band_${idx + 1}`, makeRoundedBox(0.32 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matBrass);
        drumBand.position.set(dx * 0.72, dy, dz + 0.16 * S);
        barrelPitchOffset.add(drumBand);
    }
    drumGeo.dispose();

    // Twin hydraulic elevation actuators (coupled look_at_pair pistons)
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `flak_elev_piston_${sx > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sx * 0.48 * S, 0.20 * S, 0.68 * S],
            barrelPitchOffset, [sx * 0.48 * S, -0.22 * S, 0.52 * S],
            [0.055 * S, 0.032 * S],
            { cylinder: matTrim, rod: matSteel },
            { embed: 0.03 * S }
        );
    }

    // Prismatic Recoil Slide (recoil_pivot)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelOffsets = isQuad
        ? [[-0.28 * S, 0.16 * S], [0.28 * S, 0.16 * S], [-0.28 * S, -0.14 * S], [0.28 * S, -0.14 * S]]
        : [[-0.26 * S, 0.02 * S], [0.26 * S, 0.02 * S]];

    const barrelStartZ = 0.48 * S;
    const barrelTipZ = barrelStartZ + L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [L.rBarrel * 1.48, 0],
        [L.rBarrel * 1.48, 0.46 * S],
        [L.rBarrel * 1.24, 0.50 * S],
        [L.rBarrel * 1.12, 1.26 * S],
        [L.rBarrel * 0.94, 1.30 * S],
        [L.rBarrel * 0.86, 1.82 * S],
        [L.rBarrel * 1.38, 1.98 * S],
        [L.rBarrel * 1.44, L.barrelLen],
        [0, L.barrelLen]
    ], 14);
    barrelGeo.rotateX(Math.PI * 0.5);

    const collarGeo = makeLatheProfile([[0, 0], [L.rBarrel * 1.56, 0], [L.rBarrel * 1.56, 0.12 * S], [0, 0.12 * S]], 12);
    collarGeo.rotateX(Math.PI * 0.5);

    for (const [bi, [bx, by]] of barrelOffsets.entries()) {
        const bMesh = markNamedPart(makeMesh(`flak_barrel_${bi + 1}`, barrelGeo, matSteel));
        bMesh.position.set(bx, by, barrelStartZ);
        recoilPivot.add(bMesh);

        const cMesh = makeMesh(`flak_barrel_collar_${bi + 1}`, collarGeo, matBrass);
        cMesh.position.set(bx, by, barrelStartZ + 0.52 * S);
        recoilPivot.add(cMesh);
    }
    barrelGeo.dispose();
    collarGeo.dispose();

    // Structural barrel bridge clamp tying barrels rigidly together
    const clampH = isQuad ? 0.48 * S : 0.22 * S;
    const barrelClamp = makeMesh('flak_barrel_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, clampH, 0.16 * S, 0.03 * S, 2, 2.5)), matTrim);
    barrelClamp.position.set(0, isQuad ? 0.01 * S : 0.02 * S, barrelStartZ + 1.08 * S);
    recoilPivot.add(barrelClamp);

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0.02 * S, barrelTipZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [pwrBox.position.x - pwrBoxW * 0.5 - 0.12 * S, L.plinthH + 0.26 * S, pwrBox.position.z], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYawPivot, [-0.26 * S, 1.14 * S, -0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, bunker], { name: 'col_flak_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretBody, bustle], { name: 'col_flak_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_flak_barrels', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}