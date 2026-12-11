// Asset: rts_rocket_battery | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// 360-deg slew turret + elevating twin multi-tube rocket pods + recoil slide + optional radar & blast shields

export const meta = {
    id: 'rts_rocket_battery',
    name: 'RTS Rocket Battery',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_yaw', 'barrel_pitch', 'recoil_slide', 'night_beacons'],
    sceneTags: ['rts', 'rocket', 'missile', 'battery', 'turret', 'defense', 'military', 'base', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_tactical', options: ['olive_tactical', 'cobalt_alliance', 'crimson_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubesPerPod: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasRadarAndShields: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical 12-Tube', values: { colorway: 'olive_tactical', accentColor: '', tubesPerPod: 6, hasRadarAndShields: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 8-Tube Light', values: { colorway: 'cobalt_alliance', accentColor: '', tubesPerPod: 4, hasRadarAndShields: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 16-Tube Salvo', values: { colorway: 'crimson_vanguard', accentColor: '', tubesPerPod: 8, hasRadarAndShields: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Battery', values: { colorway: 'cobalt_alliance', accentColor: '#00E5FF', tubesPerPod: 6, hasRadarAndShields: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Assault Rack', values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', tubesPerPod: 8, hasRadarAndShields: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_radar_command_post', 'rts_power_generator', 'rts_concrete_bunker_wall', 'rts_gatling_pillbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCogPoints, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        buildTelescopingPiston, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_tactical', 'cobalt_alliance', 'crimson_vanguard'], 'olive_tactical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubesPerPod = clampInt(options.tubesPerPod, 4, 8, 6);
    const hasRadarAndShields = options.hasRadarAndShields !== undefined ? Boolean(options.hasRadarAndShields) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, tubesPerPod, hasRadarAndShields, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_tactical: { armor: '#4E6346', warhead: '#D4523A', concrete: '#757D86', frame: '#383F48', steel: '#BCC6D2', glow: '#FF9E2C', unitCode: 'RB-04' },
        cobalt_alliance: { armor: '#345B8C', warhead: '#E2A43B', concrete: '#78828E', frame: '#323A46', steel: '#C4CEDB', glow: '#00E5FF', unitCode: 'SAM-7' },
        crimson_vanguard: { armor: '#8A333C', warhead: '#E6B84C', concrete: '#6A6E76', frame: '#34363E', steel: '#B4BCC6', glow: '#FF3B6B', unitCode: 'MLR-9' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_tactical;
    const glowHex = resolveHex(accentColor, pal.glow);

    const colsPerPod = tubesPerPod / 2;
    const podInnerW = (colsPerPod * 0.24 + 0.14) * S;
    const L = strictLayout({
        S,
        rPlinth: 1.62 * S,
        plinthH: 0.30 * S,
        collarH: 0.20 * S,
        pedestalW: 1.68 * S,
        pedestalH: 1.06 * S,
        pedestalD: 1.68 * S,
        slewY: 1.54 * S,
        rSlew: 0.94 * S,
        deckH: 0.24 * S,
        trunnionLocalY: 0.86 * S,
        trunnionLocalZ: 0.08 * S,
        bustleTopY: 0.88 * S,
        cradleHalfW: 0.56 * S,
        podW: podInnerW,
        podH: 0.64 * S,
        podD: 1.24 * S,
        podCenterX: 0.56 * S + podInnerW * 0.5 + 0.08 * S,
        rTube: 0.088 * S,
        recoilStroke: 0.22 * S
    });

    const matConcrete = makeMat('mat_bat_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bat_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_bat_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matSlewGear = makeMat('mat_bat_slew_gear', 'metal_hardware', {
        color: '#525B66', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_bat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWarhead = makeMat('mat_bat_warhead', 'secondary_trim', {
        color: pal.warhead, roughness: 0.34, metalness: 0.14
    });
    const matOptic = makeMat('mat_bat_optic', 'glass_clear', {
        color: '#1E3C54', roughness: 0.10, metalness: 0.22, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_bat_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bat_armor) matByName.mat_bat_armor.color.set(p.armor);
        if (matByName.mat_bat_warhead) matByName.mat_bat_warhead.color.set(p.warhead);
        if (matByName.mat_bat_concrete) matByName.mat_bat_concrete.color.set(p.concrete);
        if (matByName.mat_bat_frame) matByName.mat_bat_frame.color.set(p.frame);
        if (matByName.mat_bat_glow) {
            matByName.mat_bat_glow.color.set(g);
            setDayEmissive(matByName.mat_bat_glow, g, 0.28);
            setNightEmissive(matByName.mat_bat_glow, g, 1.55);
        }
    });

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinth = markNamedPart(makeMesh(
        'battery_octagonal_plinth',
        bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 })),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collarPts = octPts.map(([x, z]) => [x * 0.80, z * 0.80]);
    const collar = markNamedPart(makeMesh(
        'battery_armor_collar',
        makeBeveledExtrude(collarPts, L.collarH, 0.025 * S, { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 1 }),
        matFrame
    ));
    collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(collar);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.62 * S, 0.42 * S, 0.03 * S, 2, 2.5, 0.72));
    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.6);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rPlinth * 0.68);
        const bz = Math.sin(ang) * (L.rPlinth * 0.68);
        const buttress = makeMesh(`battery_buttress_${b + 1}`, buttressGeo, matArmor);
        buttress.position.set(bx, L.plinthH + 0.28 * S, bz);
        buttress.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(buttress);

        const bolt = makeMesh(`battery_plinth_bolt_${b + 1}`, boltGeo, matSteel);
        bolt.position.set(Math.cos(ang) * (L.rPlinth * 0.84), L.plinthH + 0.02 * S, Math.sin(ang) * (L.rPlinth * 0.84));
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    const pedBaseY = L.plinthH + L.collarH - 0.04 * S;
    const pedestal = markNamedPart(makeMesh(
        'battery_pedestal_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.08 * S, 2, 2.45, 0.90)),
        matArmor
    ));
    pedestal.position.set(0, pedBaseY + L.pedestalH * 0.5, 0);
    animGroup.add(pedestal);

    const hatch = markNamedPart(makeMesh(
        'battery_service_hatch',
        makeRecessedPanel(0.76 * S, 0.66 * S, 0.14 * S, 0.07 * S, 0.07 * S, 0.014 * S),
        matFrame
    ));
    mountOnBounds(hatch, pedestal, '+z', 0.015 * S, [0, -0.04 * S, 0], animGroup);

    const matHatchDecal = makeCanvasDecal('mat_bat_hatch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, h * 0.78);
            ctx2d.lineTo(i + 28, h * 0.78);
            ctx2d.lineTo(i - 4, h);
            ctx2d.lineTo(i - 32, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h * 0.66);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.unitCode, w * 0.5, h * 0.36, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CAUTION BLAST', w * 0.5, h * 0.58, w - 72);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('battery_hatch_stencil', hatch, matHatchDecal, [0.58 * S, 0.48 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const xfmr = markNamedPart(makeMesh(
        'battery_power_transformer',
        makeRoundedBox(0.46 * S, 0.64 * S, 0.56 * S, 0.04 * S, 2, 2.5),
        matFrame
    ));
    xfmr.position.set(L.pedestalW * 0.5 + 0.18 * S, L.plinthH + 0.34 * S, -0.30 * S);
    animGroup.add(xfmr);

    const finGeo = makeRoundedBox(0.06 * S, 0.44 * S, 0.38 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`battery_xfmr_fin_${f + 1}`, finGeo, matSteel);
        fin.position.set(L.pedestalW * 0.5 + 0.42 * S, L.plinthH + 0.34 * S, -0.30 * S + (f - 1) * 0.12 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const cableMesh = makeMesh(
        'battery_power_conduit',
        makeTaperedTube([
            [L.pedestalW * 0.5 + 0.16 * S, L.plinthH + 0.62 * S, -0.30 * S],
            [L.pedestalW * 0.5 + 0.14 * S, L.plinthH + 0.88 * S, -0.22 * S],
            [L.pedestalW * 0.42, L.plinthH + 0.90 * S, -0.18 * S]
        ], 0.052 * S, 12, 10),
        matFrame
    );
    animGroup.add(cableMesh);

    const manifold = markNamedPart(makeMesh(
        'battery_hydraulic_manifold',
        makeRoundedBox(0.42 * S, 0.58 * S, 0.52 * S, 0.04 * S, 2, 2.5),
        matFrame
    ));
    manifold.position.set(-(L.pedestalW * 0.5 + 0.16 * S), L.plinthH + 0.32 * S, -0.28 * S);
    animGroup.add(manifold);

    const flangeGeo = makeLatheProfile([
        [0.07 * S, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S],
        [0.105 * S, 0.04 * S], [0.105 * S, 0.18 * S], [0.07 * S, 0.18 * S]
    ], 12);
    const portFlange = makeMesh('battery_conduit_port', flangeGeo, matSteel);
    portFlange.rotation.z = Math.PI * 0.5;
    portFlange.position.set(-(L.pedestalW * 0.5 + 0.35 * S), L.plinthH + 0.32 * S, -0.28 * S);
    animGroup.add(portFlange);
    flangeGeo.dispose();

    const dialRimGeo = new THREE.TorusGeometry(0.11 * S, 0.015 * S, 8, 16);
    const dialRim = makeMesh('battery_pressure_dial_rim', dialRimGeo, matSteel);
    dialRim.position.set(-(L.pedestalW * 0.5 + 0.16 * S), L.plinthH + 0.38 * S, -0.01 * S);
    animGroup.add(dialRim);
    dialRimGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_bat_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('battery_pressure_dial', manifold, matDialDecal, [0.19 * S, 0.19 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const slewBaseGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 0.96, 0.12 * S],
        [L.rSlew * 0.86, 0.16 * S], [0, 0.16 * S]
    ], 20);
    const slewBase = makeMesh('battery_slew_housing', slewBaseGeo, matFrame);
    slewBase.position.set(0, L.slewY - 0.14 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGear = makeMesh(
        'turret_slew_gear',
        makeBeveledExtrude(makeCogPoints(20, L.rSlew * 0.90, L.rSlew * 0.80, 0.46), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }),
        matSlewGear
    );
    slewGear.position.set(0, 0.04 * S, 0);
    turretYawPivot.add(slewGear);

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.92, 0], [L.rSlew * 0.95, 0.06 * S],
        [L.rSlew * 0.88, L.deckH], [0, L.deckH]
    ], 20);
    const turntableDeck = markNamedPart(makeMesh('turret_deck', deckGeo, matArmor));
    turntableDeck.position.set(0, 0.08 * S, 0);
    turretYawPivot.add(turntableDeck);
    deckGeo.dispose();

    const bustle = markNamedPart(makeMesh(
        'turret_rear_bustle',
        bakeConvexEdgeHighlight(makeRoundedBox(1.26 * S, 0.62 * S, 0.72 * S, 0.05 * S, 2, 2.45, 0.92)),
        matArmor
    ));
    bustle.position.set(0, L.deckH + 0.34 * S, -0.58 * S);
    turretYawPivot.add(bustle);

    const bustleVent = makeMesh(
        'turret_bustle_vent',
        makeRecessedPanel(0.86 * S, 0.34 * S, 0.10 * S, 0.06 * S, 0.05 * S, 0.012 * S, { face: '-z' }),
        matFrame
    );
    mountOnBounds(bustleVent, bustle, '-z', 0.015 * S, [0, 0.04 * S, 0], turretYawPivot);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.44 * S, 0], [0.46 * S, 0], [0.28 * S, 0.84 * S], [-0.26 * S, 0.84 * S]
    ], 0.16 * S, 0.022 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`turret_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame));
        cheek.position.set(sgn * (L.cradleHalfW - 0.08 * S), L.deckH + 0.02 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);
    }
    cheekGeo.dispose();

    const mastBase = makeMesh('turret_sensor_mast', makeRoundedBox(0.18 * S, 0.42 * S, 0.18 * S, 0.025 * S, 1, 2.5), matFrame);
    mastBase.position.set(0.56 * S, L.bustleTopY + 0.14 * S, -0.66 * S);
    const beaconDome = makeMesh('turret_status_beacon', new THREE.SphereGeometry(0.085 * S, 12, 8), matGlow, false);
    beaconDome.position.set(0.56 * S, L.bustleTopY + 0.40 * S, -0.66 * S);
    const antennaMesh = makeMesh(
        'turret_comms_antenna',
        makeTaperedTube([[0.56 * S, L.bustleTopY + 0.32 * S, -0.74 * S], [0.60 * S, L.bustleTopY + 0.92 * S, -0.82 * S]], [0.022 * S, 0.008 * S], 6, 8),
        matSteel
    );
    turretYawPivot.add(mastBase, beaconDome, antennaMesh);

    if (hasRadarAndShields) {
        const radarPedGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.24 * S], [0, 0.24 * S]
        ], 12);
        const radarPed = makeMesh('turret_radar_pedestal', radarPedGeo, matFrame);
        radarPed.position.set(-0.22 * S, L.bustleTopY - 0.04 * S, -0.60 * S);
        turretYawPivot.add(radarPed);
        radarPedGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', turretYawPivot, [-0.22 * S, L.bustleTopY + 0.26 * S, -0.60 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.74 * S, 0.42 * S, 0.042 * S, -0.26, -0.18, { segX: 10, segY: 6, oval: 0.62 }));
        const radarDish = markNamedPart(makeMesh('turret_radar_dish', dishGeo, matSteel));
        radarDish.position.set(0, 0.14 * S, -0.04 * S);
        radarDish.rotation.x = -0.18;
        radarPivot.add(radarDish);
        dishGeo.dispose();

        makeStrutBetween('turret_radar_arm', [0, 0.14 * S, -0.03 * S], [0, 0.18 * S, 0.22 * S], 0.022 * S, matFrame, { parent: radarPivot, embed: 0.02 * S });
        const feedHorn = makeMesh('turret_radar_horn', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        feedHorn.position.set(0, 0.18 * S, 0.23 * S);
        radarPivot.add(feedHorn);

        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.58 * S, 0.78 * S, 0.024 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`turret_blast_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor);
            shield.position.set(sgn * (L.cradleHalfW + 0.06 * S), L.deckH + 0.44 * S, 0.14 * S);
            shield.rotation.z = -sgn * 0.14;
            turretYawPivot.add(shield);
        }
        shieldGeo.dispose();
    }

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 10] }
    }));
    const launcherPitchOffset = makeOffsetGroup(barrelPitchPivot, 'launcher_pitch_offset', { rot: [-0.26, 0, 0] });

    const crossAxleGeo = makeLatheProfile([
        [0, -(L.podCenterX + 0.06 * S)], [0.12 * S, -(L.podCenterX + 0.06 * S)],
        [0.12 * S, L.podCenterX + 0.06 * S], [0, L.podCenterX + 0.06 * S]
    ], 14);
    crossAxleGeo.rotateZ(Math.PI * 0.5);
    const crossAxle = markNamedPart(makeMesh('launcher_elevation_axle', crossAxleGeo, matFrame));
    launcherPitchOffset.add(crossAxle);
    crossAxleGeo.dispose();

    const opticPod = markNamedPart(makeMesh(
        'launcher_optic_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.46 * S, 0.72 * S, 0.045 * S, 2, 2.45)),
        matArmor
    ));
    opticPod.position.set(0, 0.06 * S, 0.08 * S);
    launcherPitchOffset.add(opticPod);

    const opticHood = makeMesh('launcher_optic_hood', makeRoundedBox(0.46 * S, 0.09 * S, 0.28 * S, 0.02 * S, 1, 2.5), matFrame);
    opticHood.position.set(0, 0.25 * S, 0.44 * S);
    const opticLens = makeMesh('launcher_optic_lens', new THREE.SphereGeometry(0.14 * S, 14, 10), matOptic);
    opticLens.scale.set(1.0, 1.0, 0.45);
    opticLens.position.set(-0.08 * S, 0.05 * S, 0.43 * S);
    const laserEmitter = makeMesh('launcher_laser_diode', new THREE.CylinderGeometry(0.048 * S, 0.048 * S, 0.08 * S, 10), matGlow, false);
    laserEmitter.rotation.x = Math.PI * 0.5;
    laserEmitter.position.set(0.14 * S, 0.05 * S, 0.44 * S);
    launcherPitchOffset.add(opticHood, opticLens, laserEmitter);

    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `elevation_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYawPivot, [sgn * 0.34 * S, L.deckH + 0.08 * S, 0.48 * S],
            launcherPitchOffset, [sgn * 0.34 * S, -0.18 * S, 0.30 * S],
            [0.062 * S, 0.036 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.55 }
        );
    }

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', launcherPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, -1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const matPodSideDecal = makeCanvasDecal('mat_bat_pod_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#262C36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.warhead;
        ctx2d.fillRect(0, h * 0.14, w, h * 0.22);
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MLRS', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.12 });

    const podBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, L.podD, 0.05 * S, 2, 2.45));
    const frontBezelGeo = makeRecessedPanel(L.podW * 0.90, L.podH * 0.84, 0.10 * S, 0.045 * S, 0.06 * S, 0.012 * S, { face: '+z' });
    const rearExhaustGeo = makeRecessedPanel(L.podW * 0.88, L.podH * 0.80, 0.12 * S, 0.05 * S, 0.07 * S, 0.012 * S, { face: '-z' });
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube, 0], [L.rTube, 0.14 * S], [L.rTube * 0.86, 0.16 * S], [0, 0.16 * S]
    ], 10);
    tubeGeo.rotateX(Math.PI * 0.5);
    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.72, 0], [L.rTube * 0.72, 0.08 * S],
        [L.rTube * 0.48, 0.18 * S], [0, 0.26 * S]
    ], 10);
    warheadGeo.rotateX(Math.PI * 0.5);
    const lugGeo = makeRoundedBox(0.08 * S, 0.09 * S, 0.18 * S, 0.016 * S, 1, 2.5);
    const ledStripGeo = makeRoundedBox(L.podW * 0.56, 0.036 * S, 0.04 * S, 0.008 * S, 1, 2.6);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.podCenterX;

        const podBox = markNamedPart(makeMesh(`rocket_pod_${sideTag}`, podBoxGeo, matArmor));
        podBox.position.set(px, 0.04 * S, 0);
        recoilPivot.add(podBox);

        const frontBezel = makeMesh(`rocket_pod_bezel_${sideTag}`, frontBezelGeo, matFrame);
        frontBezel.position.set(px, 0.04 * S, L.podD * 0.5 + 0.02 * S);
        const rearExhaust = makeMesh(`rocket_pod_exhaust_${sideTag}`, rearExhaustGeo, matFrame);
        rearExhaust.position.set(px, 0.04 * S, -(L.podD * 0.5 + 0.02 * S));
        const readyLed = makeMesh(`rocket_pod_led_${sideTag}`, ledStripGeo, matGlow, false);
        readyLed.position.set(px, L.podH * 0.5 + 0.04 * S, L.podD * 0.34);
        recoilPivot.add(frontBezel, rearExhaust, readyLed);

        for (const dz of [-0.34 * S, 0.34 * S]) {
            const lug = makeMesh(`rocket_pod_lug_${sideTag}_${dz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
            lug.position.set(px, L.podH * 0.5 + 0.06 * S, dz);
            recoilPivot.add(lug);
        }

        mountSurfaceDecal(`rocket_pod_decal_${sideTag}`, podBox, matPodSideDecal, [0.74 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: recoilPivot
        });

        for (let row = 0; row < 2; row++) {
            const ty = 0.04 * S + (row === 0 ? -0.135 * S : 0.135 * S);
            for (let col = 0; col < colsPerPod; col++) {
                const tx = px + (col - (colsPerPod - 1) * 0.5) * 0.22 * S;
                const cellIdx = row * colsPerPod + col + 1;
                const tube = makeMesh(`rocket_tube_${sideTag}_${cellIdx}`, tubeGeo, matSteel);
                tube.position.set(tx, ty, L.podD * 0.5 - 0.02 * S);
                const nose = makeMesh(`rocket_warhead_${sideTag}_${cellIdx}`, warheadGeo, matWarhead);
                nose.position.set(tx, ty, L.podD * 0.5 + 0.06 * S);
                recoilPivot.add(tube, nose);
            }
        }
    }
    podBoxGeo.dispose();
    frontBezelGeo.dispose();
    rearExhaustGeo.dispose();
    tubeGeo.dispose();
    warheadGeo.dispose();
    lugGeo.dispose();
    ledStripGeo.dispose();

    addSocket('turret_muzzle', recoilPivot, [0, 0.04 * S, L.podD * 0.5 + 0.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', recoilPivot, [0, 0.04 * S, -(L.podD * 0.5 + 0.10 * S)], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('port_a', animGroup, [-(L.pedestalW * 0.5 + 0.52 * S), L.plinthH + 0.32 * S, -0.28 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('roof_mount', turretYawPivot, [0.16 * S, L.bustleTopY + 0.02 * S, -0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, collar, pedestal, xfmr, manifold], { name: 'col_battery_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([turntableDeck, bustle], { name: 'col_battery_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(recoilPivot, { name: 'col_battery_launcher', type: 'box', parentNode: launcherPitchOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}