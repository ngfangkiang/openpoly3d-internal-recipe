// Asset: rts_missile_pod | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS defense missile pod with 360° yaw turret, pitching salvo rack, recoil slide, and hydraulic elevation pistons.
export const meta = {
    id: 'rts_missile_pod',
    name: 'RTS Missile Pod',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'missile_salvo', 'night_beacon'],
    sceneTags: ['rts', 'missile', 'pod', 'turret', 'defense', 'base', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'cobalt_aegis', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podTubes: { type: 'select', group: 'structure', default: '6_pack', options: ['4_pack', '6_pack', '8_pack'] },
        hasRadarAndShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard 6-Tube Pod', values: { colorway: 'vanguard_olive', accentColor: '', podTubes: '6_pack', hasRadarAndShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Tube Sentry', values: { colorway: 'vanguard_olive', accentColor: '', podTubes: '4_pack', hasRadarAndShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Tube Battery', values: { colorway: 'crimson_siege', accentColor: '', podTubes: '8_pack', hasRadarAndShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Alert Battery', values: { colorway: 'cobalt_aegis', accentColor: '#00E5FF', podTubes: '6_pack', hasRadarAndShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped 8-Tube Rack', values: { colorway: 'cobalt_aegis', accentColor: '#FF9E2C', podTubes: '8_pack', hasRadarAndShield: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_supply_depot', 'rts_laser_turret', 'rts_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'cobalt_aegis', 'crimson_siege'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podTubes = pick(options.podTubes, ['4_pack', '6_pack', '8_pack'], '6_pack');
    const hasRadarAndShield = options.hasRadarAndShield !== undefined ? Boolean(options.hasRadarAndShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podTubes, hasRadarAndShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_olive: { armor: '#4F6348', frame: '#363D46', hardware: '#C89B4B', warhead: '#D45A38', concrete: '#727A84', glow: '#FF9E2C' },
        cobalt_aegis: { armor: '#355A8C', frame: '#323A46', hardware: '#BAC6D4', warhead: '#E09F3E', concrete: '#6E7782', glow: '#00E5FF' },
        crimson_siege: { armor: '#8E353E', frame: '#343840', hardware: '#D4A24C', warhead: '#E8B84B', concrete: '#686D76', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubeCols = podTubes === '4_pack' ? 2 : (podTubes === '8_pack' ? 4 : 3);
    const tubeRows = 2;
    const cellPitch = 0.25 * S;
    const podW = (tubeCols * cellPitch + 0.26 * S);
    const podH = (tubeRows * cellPitch + 0.24 * S);
    const podD = 1.18 * S;
    const plinthH = 0.24 * S;
    const pedH = 1.06 * S;
    const slewH = 0.16 * S;
    const yawPivotY = plinthH + pedH + slewH - 0.04 * S;

    const L = strictLayout({
        S,
        tubeCols,
        tubeRows,
        cellPitch,
        rPlinth: 1.48 * S,
        plinthH,
        pedW: 1.46 * S,
        pedH,
        pedD: 1.46 * S,
        rSlew: 0.68 * S,
        slewH,
        yawPivotY,
        deckH: 0.16 * S,
        rDeck: 0.64 * S,
        trunnionLocalY: 0.72 * S,
        trunnionHalfX: podW * 0.5 + 0.13 * S,
        podW,
        podH,
        podD,
        rTube: 0.088 * S,
        recoilStroke: 0.18 * S,
        rDish: 0.24 * S
    });

    const matConcrete = makeMat('mat_pod_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.04 });
    const matArmor = makeMat('mat_pod_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_pod_frame', 'secondary_trim', { color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matTurntable = makeMat('mat_pod_turntable', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matWarhead = makeMat('mat_pod_warhead', 'secondary_trim', { color: pal.warhead, roughness: 0.38, metalness: 0.16 });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', { color: '#282D34', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.25, transparent: true, opacity: 0.74, depthWrite: false
    });
    const matGlow = makeMat('mat_pod_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_armor) matByName.mat_pod_armor.color.set(p.armor);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_turntable) matByName.mat_pod_turntable.color.set(p.frame);
        if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.hardware);
        if (matByName.mat_pod_warhead) matByName.mat_pod_warhead.color.set(p.warhead);
        if (matByName.mat_pod_beacon) {
            matByName.mat_pod_beacon.color.set(g);
            setDayEmissive(matByName.mat_pod_beacon, g, 0.35);
            setNightEmissive(matByName.mat_pod_beacon, g, 1.60);
        }
    });

    // ---- 1. Static Reinforced Octagonal Base & Pedestal (animGroup) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(octPts, L.plinthH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 });
    const plinth = markNamedPart(makeMesh('pod_oct_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5));
    const boltGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const px = Math.cos(ang) * (L.rPlinth * 0.68);
        const pz = Math.sin(ang) * (L.rPlinth * 0.68);
        const pad = makeMesh(`pod_outrigger_pad_${i + 1}`, padGeo, matFrame);
        pad.position.set(px, L.plinthH + 0.04 * S, pz);
        pad.rotation.y = Math.atan2(px, pz);
        animGroup.add(pad);

        const b1 = makeMesh(`pod_anchor_bolt_${i + 1}a`, boltGeo, matHardware);
        b1.position.set(px + Math.cos(ang) * 0.12 * S, L.plinthH + 0.125 * S, pz + Math.sin(ang) * 0.12 * S);
        animGroup.add(b1);
    }
    padGeo.dispose();

    const pedBaseY = L.plinthH - 0.02 * S;
    const pedestal = markNamedPart(makeMesh('pod_pedestal_bunker', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.10 * S, 2, 2.45, 0.86)), matArmor));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const buttressGeo = makeRoundedBox(0.22 * S, L.pedH * 0.82, 0.28 * S, 0.03 * S, 2, 2.5, 0.72);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const bx = Math.cos(ang) * (L.pedW * 0.48);
        const bz = Math.sin(ang) * (L.pedD * 0.48);
        const rib = makeMesh(`pod_buttress_${i + 1}`, buttressGeo, matFrame);
        rib.position.set(bx, pedBaseY + L.pedH * 0.40, bz);
        rib.rotation.y = Math.atan2(bx, bz);
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    // Recessed front service hatch mounted strictly proud of tapered pedestal
    const hatchMesh = markNamedPart(makeMesh('pod_service_hatch', makeRecessedPanel(0.62 * S, 0.58 * S, 0.14 * S, 0.06 * S, 0.07 * S, 0.015 * S), matFrame));
    mountOnBounds(hatchMesh, pedestal, '+z', 0.015 * S, [0, -0.08 * S, 0], animGroup);

    const matStencil = makeCanvasDecal('mat_pod_hatch_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        const stripeH = h * 0.18;
        ctx2d.fillRect(0, h - stripeH, w, stripeH);
        ctx2d.fillStyle = '#1D2229';
        for (let sx = -w; sx < w * 2; sx += 52) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - stripeH);
            ctx2d.lineTo(sx + 26, h - stripeH);
            ctx2d.lineTo(sx + 8, h);
            ctx2d.lineTo(sx - 18, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 24, w - 48, h - stripeH - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SAM-0' + (tubeCols * tubeRows), w * 0.5, h * 0.42, w - 80);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('ARMED', w * 0.5, h * 0.64, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('pod_hatch_decal', hatchMesh, matStencil, [0.46 * S, 0.42 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: animGroup });

    // Rear louver exhaust vent for back_34 richness
    const rearVent = makeMesh('pod_rear_vent', makeRecessedPanel(0.72 * S, 0.46 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S), matFrame);
    mountOnBounds(rearVent, pedestal, '-z', 0.015 * S, [0, 0.02 * S, 0], animGroup);

    // Low-profile asymmetric power junction box (strictly below yawPivotY - 0.35*S for 360° sweep clearance)
    const jBox = markNamedPart(makeMesh('pod_power_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.44 * S, 0.38 * S, 0.03 * S, 2, 2.5)), matFrame));
    jBox.position.set(L.pedW * 0.5 + 0.11 * S, L.plinthH + 0.22 * S, -0.18 * S);
    animGroup.add(jBox);
    const jLed = makeMesh('pod_junction_led', makeRoundedBox(0.05 * S, 0.10 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    jLed.position.set(L.pedW * 0.5 + 0.27 * S, L.plinthH + 0.32 * S, -0.18 * S);
    animGroup.add(jLed);
    const conduitGeo = makeTaperedTube([
        [L.pedW * 0.5 + 0.12 * S, L.plinthH + 0.42 * S, -0.18 * S],
        [L.pedW * 0.5 + 0.12 * S, L.plinthH + 0.58 * S, -0.18 * S],
        [L.pedW * 0.46, L.plinthH + 0.64 * S, -0.18 * S]
    ], 0.042 * S, 12, 8);
    animGroup.add(makeMesh('pod_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // Heavy Bearing Slew Ring
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 1.08, 0], [L.rSlew * 1.08, L.slewH * 0.45],
        [L.rSlew * 0.96, L.slewH * 0.55], [L.rSlew * 0.96, L.slewH], [0, L.slewH]
    ], 20);
    const slewRing = markNamedPart(makeMesh('pod_slew_ring', slewGeo, matFrame));
    slewRing.position.set(0, pedBaseY + L.pedH - 0.04 * S, 0);
    animGroup.add(slewRing);
    slewGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const a = i * (Math.PI / 4);
        const sb = makeMesh(`pod_slew_bolt_${i + 1}`, boltGeo, matHardware);
        sb.position.set(Math.cos(a) * (L.rSlew * 1.01), pedBaseY + L.pedH + L.slewH * 0.46, Math.sin(a) * (L.rSlew * 1.01));
        animGroup.add(sb);
    }
    boltGeo.dispose();

    // ---- 2. Rotating Turret Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72],
        [L.rDeck * 0.92, L.deckH], [0, L.deckH]
    ], 20);
    const turretDeck = markNamedPart(makeMesh('pod_turntable_deck', deckGeo, matTurntable));
    turretYaw.add(turretDeck);
    deckGeo.dispose();

    // Rear Armored Counterweight Bustle & Heat-Sink Fins
    const bustle = markNamedPart(makeMesh('pod_turret_bustle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.44 * S, 0.52 * S, 0.05 * S, 2, 2.45)), matArmor));
    bustle.position.set(0, L.deckH + 0.18 * S, -0.36 * S);
    turretYaw.add(bustle);

    const finGeo = makeRoundedBox(0.68 * S, 0.042 * S, 0.09 * S, 0.01 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`pod_bustle_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.deckH + 0.08 * S + f * 0.11 * S, -0.63 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Twin U-Shaped Trunnion Yoke Cheeks
    const cheekPts = [
        [-0.24 * S, 0], [0.24 * S, 0], [0.18 * S, L.trunnionLocalY + 0.12 * S],
        [0.06 * S, L.trunnionLocalY + 0.18 * S], [-0.14 * S, L.trunnionLocalY + 0.18 * S], [-0.22 * S, L.trunnionLocalY * 0.55]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.06 * S], [0.07 * S, 0.09 * S], [0, 0.09 * S]], 12);
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`pod_trunnion_cheek_${side}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.trunnionHalfX, L.deckH - 0.03 * S, 0.04 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`pod_trunnion_cap_${side}`, capGeo, matHardware);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfX + 0.06 * S), L.trunnionLocalY, 0.04 * S);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Optional Hero Asymmetric Radar Dish (+X bustle) & Targeting Optics (-X) + Blast Shield Brows
    if (hasRadarAndShield) {
        const mast = makeMesh('pod_radar_mast', makeRoundedBox(0.11 * S, 0.42 * S, 0.11 * S, 0.02 * S, 1, 2.5), matFrame);
        mast.position.set(0.34 * S, L.deckH + 0.54 * S, -0.44 * S);
        turretYaw.add(mast);

        const radarPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [0.34 * S, L.deckH + 0.74 * S, -0.44 * S], {
            role: 'radar_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.45, 0.02 * S], [L.rDish, 0.10 * S],
            [L.rDish, 0.13 * S], [L.rDish * 0.45, 0.05 * S], [0, 0.03 * S]
        ], 16);
        dishGeo.rotateX(Math.PI * 0.42);
        const dish = markNamedPart(makeMesh('pod_radar_dish', dishGeo, matArmor));
        dish.position.set(0, 0.10 * S, -0.02 * S);
        radarPivot.add(dish);
        dishGeo.dispose();

        const feedHorn = makeMesh('pod_radar_feed', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.14 * S], [0, 0.14 * S]], 10), matHardware);
        feedHorn.rotation.x = Math.PI * 0.42;
        feedHorn.position.set(0, 0.12 * S, 0.02 * S);
        radarPivot.add(feedHorn);

        const radarTip = makeMesh('pod_radar_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        radarTip.position.set(0, 0.16 * S, 0.15 * S);
        radarPivot.add(radarTip);

        // Counter-asymmetric Targeting Optics Pod (-X bustle shoulder)
        const optHousing = markNamedPart(makeMesh('pod_optics_housing', makeRoundedBox(0.24 * S, 0.24 * S, 0.34 * S, 0.035 * S, 2, 2.5), matFrame));
        optHousing.position.set(-0.34 * S, L.deckH + 0.48 * S, -0.34 * S);
        turretYaw.add(optHousing);
        const optLens = makeMesh('pod_optics_lens', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.03 * S], [0, 0.05 * S]], 14), matGlass, false);
        optLens.rotation.x = Math.PI * 0.5;
        optLens.position.set(-0.34 * S, L.deckH + 0.48 * S, -0.17 * S);
        turretYaw.add(optLens);
        const optLed = makeMesh('pod_optics_laser_dot', new THREE.SphereGeometry(0.026 * S, 8, 6), matGlow, false);
        optLed.position.set(-0.26 * S, L.deckH + 0.55 * S, -0.17 * S);
        turretYaw.add(optLed);
    }

    // ---- 3. Pitching & Recoiling Missile Launcher Pod (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.04 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 12] }
    }));
    const podOffset = makeOffsetGroup(barrelPitch, 'pod_pitch_offset', { rot: [-0.26, 0, 0] });

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', podOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Central Solid Pod Core + Non-Overlapping Front & Rear Recessed Faces (Zero Coplanar Z-Fighting)
    const coreD = L.podD - 0.24 * S;
    const podCore = markNamedPart(makeMesh('pod_launcher_core', bakeConvexEdgeHighlight(makeRoundedBox(L.podW, L.podH, coreD, 0.055 * S, 2, 2.45)), matArmor));
    recoilPivot.add(podCore);

    const frontBay = markNamedPart(makeMesh('pod_front_bay', makeRecessedPanel(L.podW - 0.02 * S, L.podH - 0.02 * S, 0.14 * S, 0.065 * S, 0.08 * S, 0.016 * S), matFrame));
    frontBay.position.set(0, 0, coreD * 0.5 + 0.055 * S);
    recoilPivot.add(frontBay);

    const rearBay = markNamedPart(makeMesh('pod_rear_blast_bay', makeRecessedPanel(L.podW - 0.02 * S, L.podH - 0.02 * S, 0.12 * S, 0.065 * S, 0.07 * S, 0.016 * S), matFrame));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, 0, -(coreD * 0.5 + 0.045 * S));
    recoilPivot.add(rearBay);

    // Armored Rib Straps Wrapping the Pod
    const strapGeo = makeRoundedBox(L.podW + 0.036 * S, L.podH + 0.036 * S, 0.10 * S, 0.024 * S, 2, 2.5);
    for (const sz of [-0.26 * S, 0.26 * S]) {
        const strap = makeMesh(`pod_armor_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matFrame);
        strap.position.set(0, 0, sz);
        recoilPivot.add(strap);
    }
    strapGeo.dispose();

    // Top Sensor Rail & Status Beacon
    const topRail = makeMesh('pod_top_rail', makeRoundedBox(L.podW * 0.62, 0.075 * S, 0.56 * S, 0.02 * S, 2, 2.5), matFrame);
    topRail.position.set(0, L.podH * 0.5 + 0.035 * S, -0.04 * S);
    recoilPivot.add(topRail);

    const beaconBase = makeMesh('pod_top_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.054 * S, 0.045 * S], [0, 0.045 * S]], 10), matHardware);
    beaconBase.position.set(0, L.podH * 0.5 + 0.068 * S, -0.18 * S);
    const topBeacon = makeMesh('pod_top_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    topBeacon.position.set(0, L.podH * 0.5 + 0.13 * S, -0.18 * S);
    recoilPivot.add(beaconBase, topBeacon);

    if (hasRadarAndShield) {
        const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.podW + 0.08 * S, 0.065 * S, 0.28 * S, 0.02 * S, 2, 2.5));
        const brow = makeMesh('pod_blast_shield_brow', browGeo, matArmor);
        brow.position.set(0, L.podH * 0.5 + 0.05 * S, L.podD * 0.38);
        brow.rotation.x = 0.18;
        recoilPivot.add(brow);
        browGeo.dispose();
    }

    // Dynamic Multi-Tube Launch Cells + Seated Warheads + Rear Exhaust Nozzles
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.rTube * 1.12, 0], [L.rTube * 1.12, 0.12 * S],
        [L.rTube * 0.94, 0.14 * S], [L.rTube * 0.78, 0.14 * S], [0, 0.10 * S]
    ], 14);
    tubeGeo.rotateX(Math.PI * 0.5);

    const warheadGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.72, 0], [L.rTube * 0.72, 0.05 * S],
        [L.rTube * 0.56, 0.12 * S], [L.rTube * 0.24, 0.18 * S], [0, 0.21 * S]
    ], 14);
    warheadGeo.rotateX(Math.PI * 0.5);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.88, 0], [L.rTube * 1.02, 0.09 * S],
        [L.rTube * 0.74, 0.09 * S], [0, 0.04 * S]
    ], 12);
    nozzleGeo.rotateX(-Math.PI * 0.5);

    const startX = -((L.tubeCols - 1) * L.cellPitch) * 0.5;
    const startY = -((L.tubeRows - 1) * L.cellPitch) * 0.5;
    let idx = 0;
    for (let r = 0; r < L.tubeRows; r++) {
        for (let c = 0; c < L.tubeCols; c++) {
            idx++;
            const tx = startX + c * L.cellPitch;
            const ty = startY + r * L.cellPitch;
            const tube = makeMesh(`pod_launch_tube_${idx}`, tubeGeo, matHardware);
            tube.position.set(tx, ty, coreD * 0.5 + 0.01 * S);
            recoilPivot.add(tube);

            const tip = makeMesh(`pod_missile_warhead_${idx}`, warheadGeo, matWarhead);
            tip.position.set(tx, ty, coreD * 0.5 + 0.07 * S);
            recoilPivot.add(tip);

            const noz = makeMesh(`pod_exhaust_nozzle_${idx}`, nozzleGeo, matHardware);
            noz.position.set(tx, ty, -(coreD * 0.5 + 0.01 * S));
            recoilPivot.add(noz);
        }
    }
    tubeGeo.dispose();
    warheadGeo.dispose();
    nozzleGeo.dispose();

    // Side Faction Emblem Decals (+X and -X pod flanks)
    const matFlankDecal = makeCanvasDecal('mat_pod_flank_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E242C';
        ctx2d.fillRect(24, 96, w - 48, h - 192);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 96, w - 48, h - 192);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(90, h * 0.5);
        ctx2d.lineTo(155, h * 0.34);
        ctx2d.lineTo(155, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('M-0' + (L.tubeCols * L.tubeRows), 185, h * 0.56, w - 230);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });
    mountSurfaceDecal('pod_flank_emblem_l', podCore, matFlankDecal, [0.42 * S, 0.34 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: recoilPivot });
    mountSurfaceDecal('pod_flank_emblem_r', podCore, matFlankDecal, [0.42 * S, 0.34 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: recoilPivot });

    // Coupled Twin Telescoping Elevation Pistons (turretYaw -> podOffset)
    const pistonX = Math.min(L.rDeck * 0.72, L.podW * 0.38);
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `pod_elev_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * pistonX, L.deckH - 0.02 * S, 0.32 * S],
            podOffset, [sgn * pistonX, -L.podH * 0.46, 0.24 * S],
            [0.052 * S, 0.032 * S],
            { cylinder: matFrame, rod: matHardware },
            { embed: 0.02 * S, maxStrokeRatio: 1.55 }
        );
    }

    // ---- 4. Standard Sockets & Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.podD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', recoilPivot, [0, 0, -(L.podD * 0.5 + 0.08 * S)], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('roof_mount', turretYaw, [0, L.deckH + 0.40 * S, -0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, pedestal, slewRing], { name: 'col_pod_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([podCore, frontBay, rearBay], { name: 'col_pod_launcher', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}