// Asset: city_sports_stadium | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental oval sports stadium with stepped seating bowl, pitch decal, cantilevered oculus roof, championship arch, and corner floodlight pylons.
// Rig: static_diorama | Sub-Archetype: 16D_world_landmark | Pivot: bottom-center

export const meta = {
    id: 'city_sports_stadium',
    name: 'Grand City Sports Stadium',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 16.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'civic_arena'],
    sceneTags: ['landmark', 'stadium', 'arena', 'sports', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_royal', options: ['civic_royal', 'crimson_arena', 'obsidian_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasRoofCanopy: { type: 'boolean', group: 'structure', default: true },
        hasFloodlightTowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Championship Arena', values: { colorway: 'civic_royal', accentColor: '', bowlHeightRatio: 1.0, hasRoofCanopy: true, hasFloodlightTowers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Open-Air Bowl', values: { colorway: 'crimson_arena', accentColor: '', bowlHeightRatio: 0.85, hasRoofCanopy: false, hasFloodlightTowers: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Olympic Stadium', values: { colorway: 'civic_royal', accentColor: '#D4A24C', bowlHeightRatio: 1.2, hasRoofCanopy: true, hasFloodlightTowers: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Match Illuminated', values: { colorway: 'obsidian_neon', accentColor: '#00E5FF', bowlHeightRatio: 1.05, hasRoofCanopy: true, hasFloodlightTowers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Bowl Floodlit', values: { colorway: 'crimson_arena', accentColor: '#FF9E2C', bowlHeightRatio: 0.95, hasRoofCanopy: false, hasFloodlightTowers: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_transit_plaza', 'city_broadcast_van', 'city_stadium_light_mast', 'city_sports_merch_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_royal', 'crimson_arena', 'obsidian_neon'], 'civic_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlHeightRatio = clamp(options.bowlHeightRatio, 0.85, 1.2, 1.0);
    const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
    const hasFloodlightTowers = options.hasFloodlightTowers !== undefined ? Boolean(options.hasFloodlightTowers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, bowlHeightRatio, hasRoofCanopy, hasFloodlightTowers, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        civic_royal: {
            facade: '#E8EDF2',
            plaza: '#7A828E',
            dark: '#38414F',
            steel: '#B8C4D0',
            seats: '#2F6FD6',
            track: '#C45B43',
            turf: '#4EA242',
            glass: '#8FD3F4',
            glow: '#FF9E2C',
            beacon: '#FF3B4E'
        },
        crimson_arena: {
            facade: '#EFEAE2',
            plaza: '#7E7872',
            dark: '#42383A',
            steel: '#C5B8A5',
            seats: '#C93B4B',
            track: '#B85038',
            turf: '#4A9C3E',
            glass: '#9CD4EC',
            glow: '#FFBE42',
            beacon: '#FF3B4E'
        },
        obsidian_neon: {
            facade: '#3A4354',
            plaza: '#2A303C',
            dark: '#1D222B',
            steel: '#9AA8B8',
            seats: '#2957A8',
            track: '#8F463B',
            turf: '#3D8C40',
            glass: '#62C4F2',
            glow: '#00E5FF',
            beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_royal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bowlHeightRatio,
        plazaW: 31.0 * S,
        plazaD: 25.0 * S,
        plazaH: 0.78 * S,
        ovalZ: 0.78,
        rOuterX: 13.6 * S,
        rInnerX: 9.6 * S,
        bowlBaseY: 0.72 * S,
        bowlH: 9.6 * S * bowlHeightRatio,
        rTrackX: 9.45 * S,
        trackH: 0.14 * S,
        pitchW: 13.8 * S,
        pitchD: 8.8 * S,
        pitchH: 0.10 * S,
        roofOuterX: 14.4 * S,
        roofInnerX: 8.6 * S,
        roofH: 1.55 * S,
        archSpanX: 14.2 * S,
        archPeakY: 24.4 * S * bowlHeightRatio,
        archZ: -4.2 * S,
        towerH: 26.2 * S * bowlHeightRatio
    });

    const bowlTopY = L.bowlBaseY + L.bowlH;
    const rOuterZ = L.rOuterX * L.ovalZ;
    const rInnerZ = L.rInnerX * L.ovalZ;

    const matPlaza = makeMat('mat_stadium_plaza', 'stone_mineral', {
        color: pal.plaza, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matFacade = makeMat('mat_stadium_facade', 'primary_surface', {
        color: pal.facade, roughness: 0.46, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_stadium_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.78, metalness: 0.08
    });
    const matSteel = makeMat('mat_stadium_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSeats = makeMat('mat_stadium_seats', 'cloth_accent', {
        color: pal.seats, roughness: 0.64, metalness: 0.04
    });
    const matTrack = makeMat('mat_stadium_track', 'stone_mineral', {
        color: pal.track, roughness: 0.84, metalness: 0.02
    });
    const matTurf = makeMat('mat_stadium_turf', 'stone_mineral', {
        color: pal.turf, roughness: 0.86, metalness: 0.01
    });
    const matGlass = makeMat('mat_stadium_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.54, depthWrite: false
    });
    const matGlow = makeMat('mat_stadium_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_stadium_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.06,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.8 : 0.35,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.8
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_royal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stadium_plaza) matByName.mat_stadium_plaza.color.set(p.plaza);
        if (matByName.mat_stadium_facade) matByName.mat_stadium_facade.color.set(p.facade);
        if (matByName.mat_stadium_dark) matByName.mat_stadium_dark.color.set(p.dark);
        if (matByName.mat_stadium_steel) matByName.mat_stadium_steel.color.set(p.steel);
        if (matByName.mat_stadium_seats) matByName.mat_stadium_seats.color.set(p.seats);
        if (matByName.mat_stadium_track) matByName.mat_stadium_track.color.set(p.track);
        if (matByName.mat_stadium_turf) matByName.mat_stadium_turf.color.set(p.turf);
        if (matByName.mat_stadium_glass) matByName.mat_stadium_glass.color.set(p.glass);
        if (matByName.mat_stadium_glow) {
            matByName.mat_stadium_glow.color.set(g);
            setDayEmissive(matByName.mat_stadium_glow, g, 0.28);
            setNightEmissive(matByName.mat_stadium_glow, g, 1.65);
        }
        if (matByName.mat_stadium_beacon) {
            matByName.mat_stadium_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_stadium_beacon, p.beacon, 0.35);
            setNightEmissive(matByName.mat_stadium_beacon, p.beacon, 1.8);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Stepped Civic Concourse Plaza & Entry Stairs
    const plazaLower = markNamedPart(makeMesh(
        'stadium_plaza_base',
        makeRoundedBox(L.plazaW + 1.4 * S, L.plazaH * 0.48, L.plazaD + 1.4 * S, 0.22 * S, 2, smooth),
        matDark
    ));
    plazaLower.position.set(0, L.plazaH * 0.24, 0);
    animGroup.add(plazaLower);

    const plazaUpper = markNamedPart(makeMesh(
        'stadium_plaza_deck',
        makeRoundedBox(L.plazaW, L.plazaH * 0.62, L.plazaD, 0.24 * S, 2, smooth),
        matPlaza
    ));
    plazaUpper.position.set(0, L.plazaH * 0.69, 0);
    animGroup.add(plazaUpper);

    const stepGeo = makeRoundedBox(7.2 * S, 0.36 * S, 1.25 * S, 0.08 * S, 1, 2.4);
    for (const sz of [1, -1]) {
        const steps = makeMesh(`stadium_entry_steps_${sz > 0 ? 'front' : 'rear'}`, stepGeo, matFacade);
        steps.position.set(0, 0.18 * S, sz * (L.plazaD * 0.5 + 0.42 * S));
        animGroup.add(steps);
    }
    stepGeo.dispose();

    // 2. Interior Athletics Track, Mowed Pitch & Goals
    const trackGeo = makeLatheProfile([
        [0, 0],
        [L.rTrackX, 0],
        [L.rTrackX, L.trackH],
        [0, L.trackH]
    ], 28, [1, 1, L.ovalZ]);
    const trackSlab = markNamedPart(makeMesh('stadium_athletics_track', trackGeo, matTrack));
    trackSlab.position.set(0, L.plazaH + 0.02 * S, 0);
    animGroup.add(trackSlab);
    trackGeo.dispose();

    const pitchSlab = markNamedPart(makeMesh(
        'stadium_grass_pitch',
        makeRoundedBox(L.pitchW, L.pitchH, L.pitchD, 0.06 * S, 1, 2.4),
        matTurf
    ));
    pitchSlab.position.set(0, L.plazaH + L.trackH + L.pitchH * 0.5 + 0.01 * S, 0);
    animGroup.add(pitchSlab);

    const matPitchDecal = makeCanvasDecal('mat_stadium_pitch_lines', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.turf;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
        const stripes = 10;
        for (let i = 0; i < stripes; i += 2) {
            ctx2d.fillRect((w / stripes) * i, 0, w / stripes, h);
        }
        ctx2d.strokeStyle = '#F4F7FA';
        ctx2d.lineWidth = 6;
        const pad = 22;
        ctx2d.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, pad);
        ctx2d.lineTo(w * 0.5, h - pad);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, h * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 5, 0, Math.PI * 2);
        ctx2d.fill();
        const boxW = w * 0.14;
        const boxH = h * 0.48;
        ctx2d.strokeRect(pad, (h - boxH) * 0.5, boxW, boxH);
        ctx2d.strokeRect(w - pad - boxW, (h - boxH) * 0.5, boxW, boxH);
        const goalW = w * 0.055;
        const goalH = h * 0.24;
        ctx2d.strokeRect(pad, (h - goalH) * 0.5, goalW, goalH);
        ctx2d.strokeRect(w - pad - goalW, (h - goalH) * 0.5, goalW, goalH);
    }, { width: 512, height: 256, roughness: 0.85, metalness: 0.0, transparent: false });
    mountSurfaceDecal('stadium_pitch_markings', pitchSlab, matPitchDecal, [L.pitchW - 0.24 * S, L.pitchD - 0.24 * S], {
        face: '+y', surfaceOffset: 0.025 * S, parent: animGroup
    });

    const pitchTopY = L.plazaH + L.trackH + L.pitchH + 0.01 * S;
    const goalPostGeo = makeRoundedBox(0.14 * S, 0.92 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    const goalBarGeo = makeRoundedBox(0.14 * S, 0.14 * S, 2.15 * S, 0.03 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const gx = sx * (L.pitchW * 0.45);
        for (const sz of [-1, 1]) {
            const post = makeMesh(`stadium_goal_post_${sx > 0 ? 'e' : 'w'}_${sz > 0 ? 'f' : 'b'}`, goalPostGeo, matFacade);
            post.position.set(gx, pitchTopY + 0.42 * S, sz * 1.0 * S);
            animGroup.add(post);
        }
        const bar = makeMesh(`stadium_goal_bar_${sx > 0 ? 'e' : 'w'}`, goalBarGeo, matFacade);
        bar.position.set(gx, pitchTopY + 0.86 * S, 0);
        animGroup.add(bar);
    }
    goalPostGeo.dispose();
    goalBarGeo.dispose();

    // 3. Sculpted Elliptical Stadium Bowl & 3-Tier Stepped Seating
    const outerBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerX + 1.45 * S, 0],
        [L.rOuterX - 0.35 * S, 0],
        [L.rOuterX + 0.55 * S, L.bowlH * 0.46],
        [L.rOuterX + 0.95 * S, L.bowlH],
        [L.rOuterX - 0.55 * S, L.bowlH],
        [L.rInnerX + 1.45 * S, L.bowlH * 0.42],
        [L.rInnerX + 1.45 * S, 0]
    ], 28, [1, 1, L.ovalZ]));
    const outerBowl = markNamedPart(makeMesh('stadium_outer_bowl', outerBowlGeo, matFacade));
    outerBowl.position.set(0, L.bowlBaseY, 0);
    animGroup.add(outerBowl);
    outerBowlGeo.dispose();

    const lowerSeatsGeo = makeLatheProfile([
        [L.rInnerX - 0.15 * S, 0],
        [L.rInnerX + 1.65 * S, 0],
        [L.rInnerX + 1.65 * S, L.bowlH * 0.36],
        [L.rInnerX + 0.92 * S, L.bowlH * 0.36],
        [L.rInnerX + 0.92 * S, L.bowlH * 0.21],
        [L.rInnerX + 0.25 * S, L.bowlH * 0.21],
        [L.rInnerX - 0.15 * S, L.bowlH * 0.09],
        [L.rInnerX - 0.15 * S, 0]
    ], 28, [1, 1, L.ovalZ]);
    const lowerSeats = markNamedPart(makeMesh('stadium_seating_lower', lowerSeatsGeo, matSeats));
    lowerSeats.position.set(0, L.bowlBaseY + 0.18 * S, 0);
    animGroup.add(lowerSeats);
    lowerSeatsGeo.dispose();

    const concourseRingGeo = makeLatheProfile([
        [L.rInnerX + 1.10 * S, 0],
        [L.rInnerX + 2.40 * S, 0],
        [L.rInnerX + 2.40 * S, 0.72 * S],
        [L.rInnerX + 1.10 * S, 0.72 * S],
        [L.rInnerX + 1.10 * S, 0]
    ], 28, [1, 1, L.ovalZ]);
    const concourseRing = markNamedPart(makeMesh('stadium_concourse_fascia', concourseRingGeo, matDark));
    concourseRing.position.set(0, L.bowlBaseY + L.bowlH * 0.38, 0);
    animGroup.add(concourseRing);
    concourseRingGeo.dispose();

    const upperSeatsGeo = makeLatheProfile([
        [L.rInnerX + 1.40 * S, 0],
        [L.rOuterX - 0.45 * S, 0],
        [L.rOuterX - 0.45 * S, L.bowlH * 0.48],
        [L.rInnerX + 2.75 * S, L.bowlH * 0.48],
        [L.rInnerX + 2.75 * S, L.bowlH * 0.31],
        [L.rInnerX + 2.05 * S, L.bowlH * 0.31],
        [L.rInnerX + 1.40 * S, L.bowlH * 0.14],
        [L.rInnerX + 1.40 * S, 0]
    ], 28, [1, 1, L.ovalZ]);
    const upperSeats = markNamedPart(makeMesh('stadium_seating_upper', upperSeatsGeo, matSeats));
    upperSeats.position.set(0, L.bowlBaseY + L.bowlH * 0.45, 0);
    animGroup.add(upperSeats);
    upperSeatsGeo.dispose();

    const upperRimGeo = makeLatheProfile([
        [L.rOuterX - 0.65 * S, 0],
        [L.rOuterX + 1.12 * S, 0],
        [L.rOuterX + 1.12 * S, 0.62 * S],
        [L.rOuterX - 0.65 * S, 0.62 * S],
        [L.rOuterX - 0.65 * S, 0]
    ], 28, [1, 1, L.ovalZ]);
    const upperRim = markNamedPart(makeMesh('stadium_upper_cornice', upperRimGeo, matSteel));
    upperRim.position.set(0, bowlTopY - 0.18 * S, 0);
    animGroup.add(upperRim);
    upperRimGeo.dispose();

    // Glowing architectural accent band wrapping outer facade (localized <= 10% emissive rule)
    const ledBandGeo = makeLatheProfile([
        [L.rOuterX + 0.56 * S, 0],
        [L.rOuterX + 0.78 * S, 0],
        [L.rOuterX + 0.78 * S, 0.34 * S],
        [L.rOuterX + 0.56 * S, 0.34 * S],
        [L.rOuterX + 0.56 * S, 0]
    ], 28, [1, 1, L.ovalZ]);
    const ledBand = markNamedPart(makeMesh('stadium_facade_led_band', ledBandGeo, matGlow, false));
    ledBand.position.set(0, L.bowlBaseY + L.bowlH * 0.56, 0);
    animGroup.add(ledBand);
    ledBandGeo.dispose();

    // 4. 16 Sculpted Exterior Exoskeleton Ribs (360-degree architectural relief)
    const ribGeo = makeRoundedBox(0.62 * S, L.bowlH + 0.45 * S, 1.35 * S, 0.12 * S, 1, 2.4, 1.12);
    const ribCount = 16;
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        if (Math.abs(Math.cos(ang)) < 0.15) continue;
        const rx = Math.cos(ang) * (L.rOuterX + 0.28 * S);
        const rz = Math.sin(ang) * (rOuterZ + 0.22 * S);
        const rib = makeMesh(`stadium_exoskeleton_rib_${i + 1}`, ribGeo, matSteel);
        rib.position.set(rx, L.bowlBaseY + L.bowlH * 0.5, rz);
        rib.rotation.y = Math.atan2(rx, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 5. Front Grand Entry Pavilion (+Z) with Recessed Vestibule & 512px Marquee
    const entryVestibule = markNamedPart(makeMesh(
        'stadium_front_entry_vestibule',
        makeRecessedPanel(6.4 * S, 3.8 * S, 1.8 * S, 0.52 * S, 0.95 * S, 0.10 * S),
        matDark
    ));
    entryVestibule.position.set(0, L.plazaH + 1.85 * S, rOuterZ + 0.45 * S);
    animGroup.add(entryVestibule);

    const entryCanopy = markNamedPart(makeMesh(
        'stadium_front_entry_canopy',
        makeRoundedBox(7.8 * S, 0.65 * S, 3.2 * S, 0.12 * S, 2, 2.4),
        matSteel
    ));
    entryCanopy.position.set(0, L.plazaH + 4.05 * S, rOuterZ + 1.15 * S);
    animGroup.add(entryCanopy);

    const marqueeBoard = markNamedPart(makeMesh(
        'stadium_front_marquee_board',
        makeRoundedBox(5.8 * S, 1.35 * S, 0.45 * S, 0.08 * S, 1, 2.4),
        matDark
    ));
    marqueeBoard.position.set(0, L.plazaH + 5.02 * S, rOuterZ + 2.25 * S);
    animGroup.add(marqueeBoard);

    const matMarqueeDecal = makeCanvasDecal('mat_stadium_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND ARENA', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('stadium_marquee_sign', marqueeBoard, matMarqueeDecal, [5.4 * S, 1.12 * S], {
        face: '+z', surfaceOffset: 0.025 * S, parent: animGroup
    });

    const entryColGeo = makeRoundedBox(0.55 * S, 4.0 * S, 0.55 * S, 0.08 * S, 1, 2.4);
    const kioskGeo = makeRoundedBox(1.85 * S, 2.15 * S, 1.45 * S, 0.14 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const col = makeMesh(`stadium_entry_column_${sx > 0 ? 'l' : 'r'}`, entryColGeo, matFacade);
        col.position.set(sx * 3.25 * S, L.plazaH + 1.98 * S, rOuterZ + 2.15 * S);
        animGroup.add(col);

        const kiosk = makeMesh(`stadium_ticket_kiosk_${sx > 0 ? 'l' : 'r'}`, kioskGeo, matFacade);
        placeOnPlinth(kiosk, plazaUpper, { xRatio: sx * 0.42, zRatio: 0.86, margin: 0.35 * S, embed: 0.05 * S });
        animGroup.add(kiosk);
    }
    entryColGeo.dispose();
    kioskGeo.dispose();

    // 6. Rear VIP & Team Tunnel Gate (-Z) for Hero Back-3/4 Detail
    const rearGate = markNamedPart(makeMesh(
        'stadium_rear_vip_gate',
        makeRecessedPanel(5.2 * S, 3.4 * S, 1.6 * S, 0.46 * S, 0.82 * S, 0.08 * S, { upAxis: '-z' }),
        matDark
    ));
    rearGate.position.set(0, L.plazaH + 1.68 * S, -(rOuterZ + 0.42 * S));
    animGroup.add(rearGate);

    const rearCanopy = makeMesh(
        'stadium_rear_vip_canopy',
        makeRoundedBox(6.2 * S, 0.52 * S, 2.4 * S, 0.10 * S, 1, 2.4),
        matSteel
    );
    rearCanopy.position.set(0, L.plazaH + 3.55 * S, -(rOuterZ + 0.92 * S));
    animGroup.add(rearCanopy);

    // 7. North Jumbotron Scoreboard (-Z Upper Rim) with 512px LED Display
    const jumboY = bowlTopY + 2.85 * S;
    const jumboZ = -(rOuterZ - 0.65 * S);
    const jumboFrame = markNamedPart(makeMesh(
        'stadium_jumbotron_housing',
        makeRecessedPanel(8.2 * S, 3.6 * S, 1.25 * S, 0.42 * S, 0.32 * S, 0.10 * S),
        matDark
    ));
    jumboFrame.position.set(0, jumboY, jumboZ);
    animGroup.add(jumboFrame);

    const matScoreDecal = makeCanvasDecal('mat_stadium_scoreboard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHAMPIONSHIP FINAL', w * 0.5, 58, w - 48);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.fillText('HOME 2 - 1 AWAY', w * 0.5, 152, w - 48);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('88:42  2ND HALF', w * 0.5, 218, w - 48);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45 });
    mountSurfaceDecal('stadium_scoreboard_screen', jumboFrame, matScoreDecal, [7.2 * S, 2.75 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.24 * S, surfaceOffset: 0.025 * S, parent: animGroup
    });

    const jumboLegGeo = makeRoundedBox(0.65 * S, 3.6 * S, 0.65 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const leg = makeMesh(`stadium_jumbotron_mast_${sx > 0 ? 'l' : 'r'}`, jumboLegGeo, matSteel);
        leg.position.set(sx * 3.1 * S, bowlTopY + 0.95 * S, jumboZ - 0.15 * S);
        animGroup.add(leg);
    }
    jumboLegGeo.dispose();

    // 8. Hero Asymmetric Broadcast Press Box & Comm Spire (+X Rim)
    const pressBox = markNamedPart(makeMesh(
        'stadium_broadcast_pressbox',
        makeRoundedBox(2.4 * S, 2.1 * S, 6.4 * S, 0.16 * S, 2, 2.4),
        matFacade
    ));
    pressBox.position.set(L.rOuterX - 0.45 * S, bowlTopY + 1.15 * S, 0.8 * S);
    animGroup.add(pressBox);

    const pressWindow = makeMesh(
        'stadium_broadcast_window',
        makeRoundedBox(0.28 * S, 1.25 * S, 5.4 * S, 0.06 * S, 1, 2.4),
        matGlass,
        false
    );
    pressWindow.position.set(L.rOuterX - 1.58 * S, bowlTopY + 1.22 * S, 0.8 * S);
    animGroup.add(pressWindow);

    const commMast = markNamedPart(makeMesh(
        'stadium_broadcast_spire',
        makeRoundedBox(0.32 * S, 6.2 * S, 0.32 * S, 0.05 * S, 1, 2.4, 0.42),
        matSteel
    ));
    commMast.position.set(L.rOuterX + 0.15 * S, bowlTopY + 4.8 * S, 2.6 * S);
    animGroup.add(commMast);

    const commBeacon = makeMesh('stadium_broadcast_beacon', new THREE.SphereGeometry(0.24 * S, 8, 6), matBeacon, false);
    commBeacon.position.set(L.rOuterX + 0.15 * S, bowlTopY + 7.95 * S, 2.6 * S);
    animGroup.add(commBeacon);

    // 9. Monumental Championship Signature Arch (Soars to ~24.4m)
    const archPts = [];
    const archSamples = 18;
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        const theta = Math.PI * (1 - u);
        const ax = Math.cos(theta) * L.archSpanX;
        const ay = L.plazaH + 0.6 * S + Math.sin(theta) * (L.archPeakY - L.plazaH - 0.6 * S);
        const az = L.archZ - Math.sin(theta) * 1.45 * S;
        archPts.push([ax, ay, az]);
    }
    const archGeo = makeTaperedTube(archPts, 0.56 * S, 26, 10, { normalHint: [0, 0, 1] });
    const archMesh = markNamedPart(makeMesh('stadium_signature_arch', archGeo, matSteel));
    animGroup.add(archMesh);
    archGeo.dispose();

    const archApexBeacon = makeMesh('stadium_arch_aviation_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matBeacon, false);
    archApexBeacon.position.set(0, L.archPeakY + 0.58 * S, L.archZ - 1.45 * S);
    animGroup.add(archApexBeacon);

    const pierGeo = makeRoundedBox(2.2 * S, 3.2 * S, 2.6 * S, 0.16 * S, 2, 2.4, 0.82);
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`stadium_arch_abutment_${sx > 0 ? 'e' : 'w'}`, pierGeo, matDark);
        pier.position.set(sx * L.archSpanX, L.plazaH + 1.45 * S, L.archZ);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    for (let ci = 1; ci <= 5; ci++) {
        const u = ci / 6;
        const theta = Math.PI * (1 - u);
        const ax = Math.cos(theta) * L.archSpanX;
        const ay = L.plazaH + 0.6 * S + Math.sin(theta) * (L.archPeakY - L.plazaH - 0.6 * S);
        const az = L.archZ - Math.sin(theta) * 1.45 * S;
        const rimAng = Math.atan2(L.archZ, ax);
        const rx = Math.cos(rimAng) * (L.rOuterX * 0.92);
        const rz = Math.sin(rimAng) * (rOuterZ * 0.92);
        const cable = makeStrutBetween(
            `stadium_arch_cable_${ci}`,
            [ax, ay - 0.25 * S, az],
            [rx, bowlTopY + (hasRoofCanopy ? L.roofH * 0.55 : 0.12 * S), rz],
            0.09 * S,
            matSteel,
            { embed: 0.12 * S, radialSeg: 6, parent: animGroup }
        );
        cable.castShadow = false;
    }

    // 10. Optional Cantilevered Oculus Roof Canopy (`hasRoofCanopy`)
    if (hasRoofCanopy) {
        const roofOuterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.roofInnerX + 1.45 * S, 0],
            [L.roofOuterX, 0],
            [L.roofOuterX - 0.35 * S, L.roofH * 0.72],
            [L.roofInnerX + 1.45 * S, L.roofH],
            [L.roofInnerX + 1.45 * S, 0]
        ], 28, [1, 1, L.ovalZ]));
        const roofOuter = markNamedPart(makeMesh('stadium_roof_canopy_ring', roofOuterGeo, matFacade));
        roofOuter.position.set(0, bowlTopY + 0.25 * S, 0);
        animGroup.add(roofOuter);
        roofOuterGeo.dispose();

        const skylightGeo = makeLatheProfile([
            [L.roofInnerX, 0],
            [L.roofInnerX + 1.55 * S, 0],
            [L.roofInnerX + 1.55 * S, 0.38 * S],
            [L.roofInnerX, 0.26 * S],
            [L.roofInnerX, 0]
        ], 28, [1, 1, L.ovalZ]);
        const skylight = markNamedPart(makeMesh('stadium_roof_skylight_ring', skylightGeo, matGlass, false));
        skylight.position.set(0, bowlTopY + L.roofH * 0.78, 0);
        animGroup.add(skylight);
        skylightGeo.dispose();

        const roofRibGeo = makeRoundedBox(0.36 * S, 0.52 * S, 4.8 * S, 0.06 * S, 1, 2.4);
        const roofRibCount = 16;
        for (let i = 0; i < roofRibCount; i++) {
            const ang = (i / roofRibCount) * Math.PI * 2;
            const rMidX = (L.roofOuterX + L.roofInnerX) * 0.5;
            const rMidZ = rMidX * L.ovalZ;
            const rx = Math.cos(ang) * rMidX;
            const rz = Math.sin(ang) * rMidZ;
            const rRib = makeMesh(`stadium_roof_rib_${i + 1}`, roofRibGeo, matSteel);
            rRib.position.set(rx, bowlTopY + L.roofH * 0.65, rz);
            rRib.rotation.y = Math.atan2(rx, rz);
            animGroup.add(rRib);
        }
        roofRibGeo.dispose();
    }

    // 11. Optional 4 Monumental Corner Floodlight Towers (`hasFloodlightTowers`)
    if (hasFloodlightTowers) {
        const pedGeo = makeRoundedBox(2.1 * S, 1.8 * S, 2.1 * S, 0.14 * S, 1, 2.4, 0.85);
        const lampHeadGeo = makeRoundedBox(3.4 * S, 2.1 * S, 0.72 * S, 0.12 * S, 1, 2.4);
        const lampFaceGeo = makeRoundedBox(3.05 * S, 1.72 * S, 0.22 * S, 0.06 * S, 1, 2.4);
        const beaconGeo = new THREE.SphereGeometry(0.28 * S, 8, 6);

        const corners = [
            ['ne', 1, -1],
            ['nw', -1, -1],
            ['se', 1, 1],
            ['sw', -1, 1]
        ];
        for (const [tag, sx, sz] of corners) {
            const ped = makeMesh(`stadium_flood_pedestal_${tag}`, pedGeo, matDark);
            placeOnPlinth(ped, plazaUpper, { xRatio: sx * 0.86, zRatio: sz * 0.84, margin: 0.32 * S, embed: 0.06 * S });
            animGroup.add(ped);

            const basePos = [ped.position.x, ped.position.y + 0.65 * S, ped.position.z];
            const topPos = [ped.position.x * 0.88, L.towerH, ped.position.z * 0.86];

            makeStrutBetween(`stadium_flood_pylon_${tag}`, basePos, topPos, [0.46 * S, 0.28 * S], matSteel, {
                embed: 0.20 * S, radialSeg: 8, parent: animGroup
            });
            makeStrutBetween(
                `stadium_flood_brace_${tag}`,
                [ped.position.x * 0.78, L.bowlBaseY + L.bowlH * 0.55, ped.position.z * 0.78],
                [ped.position.x * 0.91, L.towerH * 0.68, ped.position.z * 0.90],
                0.20 * S,
                matSteel,
                { embed: 0.18 * S, radialSeg: 6, parent: animGroup }
            );

            const yawToPitch = Math.atan2(-topPos[0], -topPos[2]);
            const head = markNamedPart(makeMesh(`stadium_flood_head_${tag}`, lampHeadGeo, matDark));
            head.position.set(topPos[0], topPos[1] + 0.45 * S, topPos[2]);
            head.rotation.set(0.32, yawToPitch, 0, 'YXZ');
            animGroup.add(head);

            const face = makeMesh(`stadium_flood_led_${tag}`, lampFaceGeo, matGlow, false);
            const fwdX = Math.sin(yawToPitch) * 0.34 * S;
            const fwdZ = Math.cos(yawToPitch) * 0.34 * S;
            face.position.set(topPos[0] + fwdX, topPos[1] + 0.38 * S, topPos[2] + fwdZ);
            face.rotation.set(0.32, yawToPitch, 0, 'YXZ');
            animGroup.add(face);

            const tBeacon = makeMesh(`stadium_flood_beacon_${tag}`, beaconGeo, matBeacon, false);
            tBeacon.position.set(topPos[0], topPos[1] + 1.72 * S, topPos[2]);
            animGroup.add(tBeacon);
        }
        pedGeo.dispose();
        lampHeadGeo.dispose();
        lampFaceGeo.dispose();
        beaconGeo.dispose();
    }

    // 12. Civic Plaza Bollards
    const bollardGeo = makeRoundedBox(0.52 * S, 1.05 * S, 0.52 * S, 0.08 * S, 1, 2.4);
    for (const [bTag, bx, bz] of [['fl', 0.24, 0.92], ['fr', -0.24, 0.92], ['bl', 0.24, -0.92], ['br', -0.24, -0.92]]) {
        const bol = makeMesh(`stadium_plaza_bollard_${bTag}`, bollardGeo, matSteel);
        placeOnPlinth(bol, plazaUpper, { xRatio: bx, zRatio: bz, margin: 0.25 * S, embed: 0.04 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // Sockets (Mandatory front_entry + roof_mount + pitch_center)
    addSocket('front_entry', animGroup, [0, L.plazaH, rOuterZ + 2.65 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.archPeakY + 0.95 * S, L.archZ - 1.45 * S], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('tile_center', animGroup, [0, pitchTopY + 0.05 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical Physics Colliders (1-6 box colliders, layer: architecture)
    addAutoCollider(plazaLower, { name: 'col_stadium_plaza', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(outerBowl, { name: 'col_stadium_bowl', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(archMesh, { name: 'col_stadium_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}