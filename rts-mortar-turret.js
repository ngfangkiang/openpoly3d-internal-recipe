// Asset: rts_mortar_turret | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Vinyl-Chibi Tactical Artillery
export const meta = {
    id: 'rts_mortar_turret',
    name: 'RTS Mortar Turret',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_yaw', 'high_angle_mortar', 'recoil_slide', 'night_beacons'],
    sceneTags: ['rts', 'mortar', 'turret', 'artillery', 'defense', 'bunker', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_olive', options: ['vanguard_olive', 'cobalt_aegis', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        barrelElevationDeg: { type: 'number', group: 'proportion', default: 32, min: 15, max: 52, step: 1 },
        hasAmmoCrane: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Bastion', values: { colorway: 'vanguard_olive', accentColor: '', armorTier: 2, barrelElevationDeg: 32, hasAmmoCrane: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Mortar', values: { colorway: 'cobalt_aegis', accentColor: '', armorTier: 1, barrelElevationDeg: 22, hasAmmoCrane: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Fortress', values: { colorway: 'crimson_siege', accentColor: '', armorTier: 3, barrelElevationDeg: 45, hasAmmoCrane: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Fire Control', values: { colorway: 'cobalt_aegis', accentColor: '#00E5FF', armorTier: 2, barrelElevationDeg: 38, hasAmmoCrane: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Direct-Fire Bunker', values: { colorway: 'vanguard_olive', accentColor: '#FF9E2C', armorTier: 3, barrelElevationDeg: 18, hasAmmoCrane: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_bunker', 'rts_radar_uplink', 'rts_supply_depot', 'rts_flak_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeCogPoints, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_olive', 'cobalt_aegis', 'crimson_siege'], 'vanguard_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorTier = clampInt(options.armorTier, 1, 3, 2);
    const barrelElevationDeg = clampInt(options.barrelElevationDeg, 15, 52, 32);
    const hasAmmoCrane = options.hasAmmoCrane !== undefined ? Boolean(options.hasAmmoCrane) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorTier, barrelElevationDeg, hasAmmoCrane, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_olive: { armor: '#4F6346', trim: '#39423B', band: '#D8A33E', glow: '#FF9E2C', decalBg: '#262C25' },
        cobalt_aegis: { armor: '#3B5F8A', trim: '#2E3A4A', band: '#E6EEF7', glow: '#00E5FF', decalBg: '#1C2634' },
        crimson_siege: { armor: '#8A383E', trim: '#3D3136', band: '#D4A24C', glow: '#FF4B5C', decalBg: '#2C1E22' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        armorTier,
        hasAmmoCrane,
        elevRad: (barrelElevationDeg * Math.PI) / 180,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        rAnchorRing: 1.22 * S,
        anchorRingH: 0.08 * S,
        pedW: 1.72 * S,
        pedH: 0.78 * S,
        pedTaper: 0.88,
        yawPivotY: 1.08 * S,
        rSlew: 0.82 * S,
        slewH: 0.14 * S,
        rDeck: 0.92 * S,
        deckH: 0.16 * S,
        cradleHalfW: 0.44 * S,
        trunnionLocalY: 0.62 * S,
        trunnionLocalZ: 0.06 * S,
        rBarrel: 0.21 * S,
        rMuzzle: 0.265 * S,
        barrelRearZ: -0.44 * S,
        barrelTipZ: 1.34 * S,
        recoilStroke: 0.26 * S,
        rShell: 0.068 * S
    });

    const matConcrete = makeMat('mat_mortar_concrete', 'stone_mineral', {
        color: '#6C737C', roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_mortar_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mortar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.28, hdrMetalness: 0.48
    });
    const matBand = makeMat('mat_mortar_band', 'secondary_trim', {
        color: pal.band, roughness: 0.42, metalness: 0.18
    });
    const matGunmetal = makeMat('mat_mortar_gunmetal', 'metal_hardware', {
        color: '#3B424D', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matSlew = makeMat('mat_mortar_slew', 'metal_hardware', {
        color: '#5B6470', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_mortar_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSandbag = makeMat('mat_mortar_sandbag', 'cloth_accent', {
        color: '#A9926E', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matOptic = makeMat('mat_mortar_optic', 'glass_clear', {
        color: '#7CE0FF', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.86, depthWrite: false
    });
    const matGlow = makeMat('mat_mortar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mortar_armor) matByName.mat_mortar_armor.color.set(p.armor);
        if (matByName.mat_mortar_trim) matByName.mat_mortar_trim.color.set(p.trim);
        if (matByName.mat_mortar_band) matByName.mat_mortar_band.color.set(p.band);
        if (matByName.mat_mortar_glow) {
            matByName.mat_mortar_glow.color.set(g);
            setDayEmissive(matByName.mat_mortar_glow, g, 0.28);
            setNightEmissive(matByName.mat_mortar_glow, g, 1.55);
        }
    });

    // ---- 1. Static Octagonal Concrete Plinth & Reinforced Pedestal ----
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.03 * S, { axis: 'y', bevelSegments: 2 }));
    const plinth = markNamedPart(makeMesh('mortar_plinth', plinthGeo, matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const anchorRingGeo = makeLatheProfile([
        [0, 0], [L.rAnchorRing, 0], [L.rAnchorRing, L.anchorRingH * 0.72],
        [L.rAnchorRing - 0.05 * S, L.anchorRingH], [0, L.anchorRingH]
    ], 16);
    const anchorRing = markNamedPart(makeMesh('mortar_anchor_ring', anchorRingGeo, matTrim));
    anchorRing.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(anchorRing);
    anchorRingGeo.dispose();

    const boltGeo = makeRoundedBox(0.08 * S, 0.05 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bolt = makeMesh(`mortar_plinth_bolt_${i + 1}`, boltGeo, matGunmetal);
        bolt.position.set(Math.cos(ang) * (L.rAnchorRing - 0.08 * S), L.plinthH + L.anchorRingH - 0.005 * S, Math.sin(ang) * (L.rAnchorRing - 0.08 * S));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const pedBaseY = L.plinthH + L.anchorRingH - 0.025 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.14 * S, 2, 2.45, L.pedTaper));
    const pedShaft = markNamedPart(makeMesh('mortar_pedestal_shaft', pedGeo, matArmor));
    pedShaft.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedShaft);
    pedGeo.dispose();

    const buttressPts = [[0, 0], [0.46 * S, 0], [0.40 * S, 0.12 * S], [0.06 * S, 0.62 * S], [0, 0.62 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.22 * S, 0.02 * S, { axis: 'x', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const bMesh = makeMesh(`mortar_ped_buttress_${i + 1}`, buttressGeo, matTrim);
        const rStart = L.pedW * 0.44;
        bMesh.position.set(Math.sin(ang) * rStart, pedBaseY + 0.01 * S, Math.cos(ang) * rStart);
        bMesh.rotation.y = ang;
        animGroup.add(bMesh);
    }
    buttressGeo.dispose();

    // Front recessed access hatch mounted cleanly proud of tapered pedestal
    const hatchGeo = makeRecessedPanel(0.68 * S, 0.50 * S, 0.12 * S, 0.075 * S, 0.055 * S, 0.015 * S, { face: '+z' });
    const frontHatch = markNamedPart(makeMesh('mortar_front_hatch', hatchGeo, matTrim));
    mountOnBounds(frontHatch, pedShaft, '+z', 0.018 * S, [0, -0.04 * S, 0], animGroup);
    hatchGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_mortar_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.band;
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h);
            ctx2d.lineTo(sx + 22, h);
            ctx2d.lineTo(sx + 22 + 64, h - 64);
            ctx2d.lineTo(sx + 64, h - 64);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('M-04', w * 0.5, h * 0.44, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.18, h * 0.54, w * 0.64, 12);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('mortar_hatch_stencil', frontHatch, matHazardDecal, [0.46 * S, 0.30 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Low-profile asymmetric static ancillaries (strictly below yawPivotY - 0.10*S)
    const powerBox = makeMesh('mortar_power_junction', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matTrim);
    powerBox.position.set(L.pedW * 0.5 + 0.10 * S, pedBaseY + 0.24 * S, -0.22 * S);
    animGroup.add(powerBox);

    const conduitPts = [
        [L.pedW * 0.5 + 0.10 * S, pedBaseY + 0.42 * S, -0.22 * S],
        [L.pedW * 0.5 + 0.10 * S, pedBaseY + 0.56 * S, -0.22 * S],
        [L.pedW * 0.42, pedBaseY + 0.56 * S, -0.22 * S]
    ];
    const conduit = makeMesh('mortar_power_conduit', makeTaperedTube(conduitPts, 0.038 * S, 10, 8), matGunmetal);
    animGroup.add(conduit);

    const bagGeo = makeRoundedBox(0.38 * S, 0.14 * S, 0.20 * S, 0.055 * S, 2, 2.25);
    const bagSpecs = [
        [-0.96 * S, L.plinthH + 0.065 * S, 0.72 * S, 0.55],
        [-0.64 * S, L.plinthH + 0.065 * S, 0.94 * S, 0.25],
        [-0.82 * S, L.plinthH + 0.185 * S, 0.82 * S, 0.42]
    ];
    for (let b = 0; b < bagSpecs.length; b++) {
        const [bx, by, bz, bry] = bagSpecs[b];
        const bag = makeMesh(`mortar_sandbag_${b + 1}`, bagGeo, matSandbag);
        bag.position.set(bx, by, bz);
        bag.rotation.set((rand() - 0.5) * 0.05, bry, (rand() - 0.5) * 0.05);
        animGroup.add(bag);
    }
    bagGeo.dispose();

    if (L.armorTier >= 2) {
        const crate = makeMesh('mortar_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.32 * S, 0.025 * S, 2, 2.5)), matTrim);
        crate.position.set(0.88 * S, L.plinthH + 0.135 * S, 0.74 * S);
        crate.rotation.y = -0.45;
        const crateBand = makeMesh('mortar_ammo_crate_band', makeRoundedBox(0.48 * S, 0.06 * S, 0.34 * S, 0.01 * S, 1, 2.6), matBand);
        crateBand.position.set(0.88 * S, L.plinthH + 0.15 * S, 0.74 * S);
        crateBand.rotation.y = -0.45;
        animGroup.add(crate, crateBand);
    }

    if (L.armorTier >= 3) {
        const outriggerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.10 * S, 0.32 * S, 0.025 * S, 1, 2.5));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
            const px = Math.sin(ang) * (L.rPlinth - 0.22 * S);
            const pz = Math.cos(ang) * (L.rPlinth - 0.22 * S);
            const pad = makeMesh(`mortar_outrigger_pad_${i + 1}`, outriggerPadGeo, matGunmetal);
            pad.position.set(px, L.plinthH + 0.045 * S, pz);
            pad.rotation.y = ang;
            animGroup.add(pad);
            makeStrutBetween(
                `mortar_outrigger_strut_${i + 1}`,
                [Math.sin(ang) * (L.pedW * 0.44), pedBaseY + 0.44 * S, Math.cos(ang) * (L.pedW * 0.44)],
                [px, L.plinthH + 0.06 * S, pz],
                0.055 * S, matTrim, { parent: animGroup, embed: 0.025 * S }
            );
        }
        outriggerPadGeo.dispose();
    }

    // ---- 2. 360-Degree Rotating Turret Head (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(24, L.rSlew, L.rSlew * 0.90, 0.44), L.slewH, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('mortar_slew_ring', slewGearGeo, matSlew));
    slewGear.position.set(0, L.slewH * 0.5 - 0.02 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.65],
        [L.rDeck - 0.08 * S, L.deckH], [0, L.deckH]
    ], 16);
    const turntableDeck = markNamedPart(makeMesh('mortar_turntable_deck', deckGeo, matSlew));
    turntableDeck.position.set(0, L.slewH - 0.03 * S, 0);
    turretYaw.add(turntableDeck);
    deckGeo.dispose();

    const deckTopY = L.slewH + L.deckH - 0.035 * S;

    // Twin sculpted trunnion cheeks flanking the open mortar elevation bay
    const cheekPts = [
        [-0.78 * S, 0], [0.58 * S, 0], [0.68 * S, 0.22 * S],
        [0.42 * S, 0.62 * S], [-0.14 * S, 0.72 * S], [-0.72 * S, 0.56 * S], [-0.82 * S, 0.24 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.22 * S, 0.028 * S, { axis: 'x', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const cheekL = markNamedPart(makeMesh('mortar_cheek_l', cheekGeo, matArmor));
    cheekL.position.set(L.cradleHalfW + 0.11 * S, deckTopY - 0.02 * S, 0);
    const cheekR = markNamedPart(makeMesh('mortar_cheek_r', cheekGeo, matArmor));
    cheekR.position.set(-(L.cradleHalfW + 0.11 * S), deckTopY - 0.02 * S, 0);
    turretYaw.add(cheekL, cheekR);
    cheekGeo.dispose();

    // Trunnion bearing caps on outer cheeks
    const trunCapGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`mortar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.21 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    trunCapGeo.dispose();

    // Rear armored counterweight bustle & cooling vent (rich back_34 detail)
    const rearBustle = markNamedPart(makeMesh('mortar_rear_bustle', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.52 * S, 0.54 * S, 0.06 * S, 2, 2.45)), matArmor));
    rearBustle.position.set(0, deckTopY + 0.25 * S, -0.78 * S);
    turretYaw.add(rearBustle);

    const rearVent = makeMesh('mortar_rear_vent', makeRecessedPanel(0.74 * S, 0.26 * S, 0.10 * S, 0.06 * S, 0.05 * S, 0.012 * S, { face: '-z' }), matGunmetal);
    rearVent.position.set(0, deckTopY + 0.26 * S, -1.04 * S);
    turretYaw.add(rearVent);

    for (const sgn of [-1, 1]) {
        const exhaustStrip = makeMesh(`mortar_rear_beacon_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, 0.055 * S, 0.05 * S, 0.012 * S, 1, 2.6), matGlow, false);
        exhaustStrip.position.set(sgn * 0.44 * S, deckTopY + 0.40 * S, -1.04 * S);
        turretYaw.add(exhaustStrip);
    }

    // Asymmetric Right-Side Fire-Control Sensor Pod + Optic Lens + Whip Antennas
    const sensorPod = markNamedPart(makeMesh('mortar_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.48 * S, 0.045 * S, 2, 2.45)), matTrim));
    sensorPod.position.set(-(L.cradleHalfW + 0.34 * S), deckTopY + 0.44 * S, 0.04 * S);
    turretYaw.add(sensorPod);

    const opticHousingGeo = makeLatheProfile([[0.095 * S, 0], [0.12 * S, 0], [0.12 * S, 0.07 * S], [0.095 * S, 0.09 * S], [0, 0.09 * S]], 12);
    opticHousingGeo.rotateX(Math.PI * 0.5);
    const opticHousing = makeMesh('mortar_optic_bezel', opticHousingGeo, matGunmetal);
    opticHousing.position.set(-(L.cradleHalfW + 0.34 * S), deckTopY + 0.46 * S, 0.26 * S);
    turretYaw.add(opticHousing);
    opticHousingGeo.dispose();

    const opticLens = makeMesh('mortar_optic_lens', new THREE.SphereGeometry(0.088 * S, 12, 8), matOptic, false);
    opticLens.scale.set(1, 1, 0.45);
    opticLens.position.set(-(L.cradleHalfW + 0.34 * S), deckTopY + 0.46 * S, 0.33 * S);
    turretYaw.add(opticLens);

    const sensorBeacon = makeMesh('mortar_sensor_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    sensorBeacon.position.set(-(L.cradleHalfW + 0.34 * S), deckTopY + 0.65 * S, -0.06 * S);
    turretYaw.add(sensorBeacon);

    for (let a = 0; a < 2; a++) {
        const antH = (0.76 - a * 0.22) * S;
        const antPts = [
            [-(L.cradleHalfW + 0.38 * S), deckTopY + 0.58 * S, (-0.14 - a * 0.08) * S],
            [-(L.cradleHalfW + 0.40 * S), deckTopY + 0.58 * S + antH * 0.55, (-0.18 - a * 0.09) * S],
            [-(L.cradleHalfW + 0.43 * S), deckTopY + 0.58 * S + antH, (-0.24 - a * 0.11) * S]
        ];
        turretYaw.add(makeMesh(`mortar_antenna_${a + 1}`, makeTaperedTube(antPts, [0.016 * S, 0.008 * S], 8, 6), matGunmetal));
    }

    // Asymmetric Left-Side Armored Ammo Bustle + Faction Insignia Decal
    const sideBustle = markNamedPart(makeMesh('mortar_side_ammo_box', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.40 * S, 0.62 * S, 0.045 * S, 2, 2.45)), matArmor));
    sideBustle.position.set(L.cradleHalfW + 0.33 * S, deckTopY + 0.34 * S, -0.08 * S);
    turretYaw.add(sideBustle);

    const sideBand = makeMesh('mortar_side_stripe', makeRoundedBox(0.32 * S, 0.08 * S, 0.60 * S, 0.015 * S, 1, 2.5), matBand);
    sideBand.position.set(L.cradleHalfW + 0.33 * S, deckTopY + 0.48 * S, -0.08 * S);
    turretYaw.add(sideBand);

    const matInsignia = makeCanvasDecal('mat_mortar_insignia', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.band;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.band;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.64, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.34);
        ctx2d.lineTo(w * 0.36, h * 0.52);
        ctx2d.lineTo(w * 0.22, h * 0.52);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SIEGE', w * 0.5, h * 0.78, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.14 });
    mountSurfaceDecal('mortar_faction_badge', sideBustle, matInsignia, [0.28 * S, 0.22 * S], {
        face: '+x', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Reusable Mortar Shell Geometry (closed watertight lathe)
    const shellGeo = makeLatheProfile([
        [0, 0], [L.rShell * 0.65, 0], [L.rShell * 0.65, 0.05 * S], [L.rShell, 0.10 * S],
        [L.rShell, 0.26 * S], [L.rShell * 0.72, 0.36 * S], [L.rShell * 0.26, 0.44 * S], [0, 0.46 * S]
    ], 12);

    if (L.armorTier >= 2) {
        // Front-sloped twin blast shields flanking the mortar elevation slot
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.56 * S, 0.09 * S, 0.025 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`mortar_blast_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matArmor);
            shield.position.set(sgn * (L.cradleHalfW + 0.14 * S), deckTopY + 0.36 * S, 0.62 * S);
            shield.rotation.set(-0.26, sgn * 0.16, 0);
            turretYaw.add(shield);
        }
        shieldGeo.dispose();

        // Rear shell rack with 3 brass mortar shells
        const rackBar = makeMesh('mortar_shell_rack_bar', makeRoundedBox(0.68 * S, 0.07 * S, 0.18 * S, 0.015 * S, 1, 2.5), matGunmetal);
        rackBar.position.set(0, deckTopY + 0.54 * S, -0.80 * S);
        turretYaw.add(rackBar);
        for (let k = -1; k <= 1; k++) {
            const sh = makeMesh(`mortar_rack_shell_${k + 2}`, shellGeo, matBrass);
            sh.position.set(k * 0.20 * S, deckTopY + 0.52 * S, -0.80 * S);
            turretYaw.add(sh);
        }
    }

    if (L.armorTier >= 3) {
        // Heavy cheek reactive armor blocks + angled target-acquisition radar dish
        const eraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.36 * S, 0.018 * S, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const era = makeMesh(`mortar_era_plate_${sgn > 0 ? 'l' : 'r'}`, eraGeo, matTrim);
            era.position.set(sgn * (L.cradleHalfW + 0.24 * S), deckTopY + 0.20 * S, 0.30 * S);
            turretYaw.add(era);
        }
        eraGeo.dispose();

        const radarPost = makeMesh('mortar_radar_mast', makeRoundedBox(0.08 * S, 0.28 * S, 0.08 * S, 0.015 * S, 1, 2.5), matGunmetal);
        radarPost.position.set(-(L.cradleHalfW + 0.34 * S), deckTopY + 0.72 * S, -0.22 * S);
        turretYaw.add(radarPost);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.06 * S], [0.24 * S, 0.09 * S], [0.20 * S, 0.09 * S], [0, 0.03 * S]
        ], 14);
        dishGeo.rotateX(Math.PI * 0.38);
        const radarDish = markNamedPart(makeMesh('mortar_radar_dish', dishGeo, matBand));
        radarDish.position.set(-(L.cradleHalfW + 0.34 * S), deckTopY + 0.88 * S, -0.22 * S);
        turretYaw.add(radarDish);
        dishGeo.dispose();
    }

    if (L.hasAmmoCrane) {
        // Rear-left automated shell-loader gantry crane & suspended brass mortar shell
        const craneX = L.cradleHalfW + 0.24 * S;
        const craneBase = makeMesh('mortar_crane_base', makeRoundedBox(0.20 * S, 0.16 * S, 0.20 * S, 0.025 * S, 1, 2.5), matGunmetal);
        craneBase.position.set(craneX, deckTopY + 0.56 * S, -0.58 * S);
        turretYaw.add(craneBase);

        const pBase = [craneX, deckTopY + 0.62 * S, -0.58 * S];
        const pElbow = [craneX + 0.04 * S, deckTopY + 1.18 * S, -0.66 * S];
        const pTip = [craneX - 0.32 * S, deckTopY + 1.24 * S, -0.44 * S];
        makeStrutBetween('mortar_crane_mast', pBase, pElbow, [0.045 * S, 0.038 * S], matBand, { parent: turretYaw, embed: 0.02 * S });
        makeStrutBetween('mortar_crane_boom', pElbow, pTip, [0.036 * S, 0.030 * S], matGunmetal, { parent: turretYaw, embed: 0.02 * S });

        const clawHub = makeMesh('mortar_crane_claw', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
        clawHub.position.set(pTip[0], pTip[1] - 0.06 * S, pTip[2]);
        turretYaw.add(clawHub);

        const loadedShell = makeMesh('mortar_crane_shell', shellGeo, matBrass);
        loadedShell.position.set(pTip[0], pTip[1] - 0.42 * S, pTip[2]);
        turretYaw.add(loadedShell);
    }
    shellGeo.dispose();

    // ---- 3. High-Angle Mortar Elevation & Recoil Assembly ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 10] }
    }));
    const barrelOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    // Fixed trunnion yoke, heavy breech block & twin hydro-pneumatic recuperators
    const breechBlock = markNamedPart(makeMesh('mortar_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.46 * S, 0.62 * S, 0.06 * S, 2, 2.4)), matTrim));
    breechBlock.position.set(0, 0, -0.14 * S);
    barrelOffset.add(breechBlock);

    const trunAxleGeo = makeLatheProfile([[0, -0.50 * S], [0.095 * S, -0.50 * S], [0.095 * S, 0.50 * S], [0, 0.50 * S]], 12);
    trunAxleGeo.rotateZ(Math.PI * 0.5);
    barrelOffset.add(makeMesh('mortar_trunnion_axle', trunAxleGeo, matGunmetal));
    trunAxleGeo.dispose();

    const recupGeo = makeLatheProfile([
        [0, -0.28 * S], [0.092 * S, -0.28 * S], [0.092 * S, 0.54 * S], [0.068 * S, 0.58 * S], [0, 0.58 * S]
    ], 12);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`mortar_recuperator_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matTrim);
        recup.position.set(sgn * 0.24 * S, -0.20 * S, 0.10 * S);
        barrelOffset.add(recup);
    }
    recupGeo.dispose();

    // Prismatic Recoil Slide Pivot along local -Z
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    }));

    // Hero Chunky Mortar Tube (watertight lathe rotated +90 deg X so +Y -> +Z)
    const barrelProfile = [
        [0, L.barrelRearZ],
        [L.rBarrel * 1.18, L.barrelRearZ],
        [L.rBarrel * 1.24, -0.20 * S],
        [L.rBarrel * 1.12, 0.08 * S],
        [L.rBarrel * 1.22, 0.14 * S],
        [L.rBarrel * 1.22, 0.24 * S],
        [L.rBarrel * 1.06, 0.28 * S],
        [L.rBarrel * 1.14, 0.42 * S],
        [L.rBarrel * 1.14, 0.50 * S],
        [L.rBarrel * 1.02, 0.54 * S],
        [L.rBarrel * 0.96, 1.04 * S],
        [L.rMuzzle, 1.08 * S],
        [L.rMuzzle, 1.30 * S],
        [L.rMuzzle * 0.92, L.barrelTipZ],
        [L.rBarrel * 0.68, L.barrelTipZ],
        [L.rBarrel * 0.64, 0.92 * S],
        [0, 0.90 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('mortar_barrel_tube', barrelGeo, matGunmetal));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Brass collar band & localized emissive firing ring on muzzle
    const collarGeo = makeLatheProfile([
        [L.rBarrel * 0.98, 0.94 * S], [L.rBarrel * 1.08, 0.94 * S],
        [L.rBarrel * 1.08, 1.04 * S], [L.rBarrel * 0.98, 1.04 * S], [L.rBarrel * 0.98, 0.94 * S]
    ], 16);
    collarGeo.rotateX(Math.PI * 0.5);
    recoilPivot.add(makeMesh('mortar_barrel_collar', collarGeo, matBrass));
    collarGeo.dispose();

    const muzzleGlowGeo = new THREE.TorusGeometry(L.rMuzzle * 0.96, 0.018 * S, 8, 18);
    const muzzleGlow = makeMesh('mortar_muzzle_glow_ring', muzzleGlowGeo, matGlow, false);
    muzzleGlow.position.set(0, 0, 1.18 * S);
    recoilPivot.add(muzzleGlow);
    muzzleGlowGeo.dispose();

    const rodGeo = makeLatheProfile([[0, 0.36 * S], [0.042 * S, 0.36 * S], [0.042 * S, 0.98 * S], [0, 0.98 * S]], 10);
    rodGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const rod = makeMesh(`mortar_recoil_rod_${sgn > 0 ? 'l' : 'r'}`, rodGeo, matBrass);
        rod.position.set(sgn * 0.24 * S, -0.20 * S, 0);
        recoilPivot.add(rod);
    }
    rodGeo.dispose();

    const clampBridge = makeMesh('mortar_recoil_yoke', makeRoundedBox(0.58 * S, 0.14 * S, 0.12 * S, 0.025 * S, 1, 2.5), matTrim);
    clampBridge.position.set(0, -0.18 * S, 0.94 * S);
    recoilPivot.add(clampBridge);

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelTipZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('roof_mount', turretYaw, [0, deckTopY + 0.56 * S, -0.78 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('port_a', animGroup, [L.pedW * 0.5 + 0.24 * S, pedBaseY + 0.24 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, pedShaft], { name: 'col_mortar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntableDeck, cheekL, cheekR, rearBustle], { name: 'col_mortar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_mortar_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}