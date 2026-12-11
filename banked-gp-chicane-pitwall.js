// Asset: banked_gp_chicane_pitwall | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 8.0m grid-locked banked Grand-Prix chicane with jersey pit-wall, alternating apex kerbs,
// lean tire-barrier stacks, race-engineer telemetry pod, and cantilevered FIA timing gantry.

export const meta = {
    id: 'banked_gp_chicane_pitwall',
    name: 'Banked Grand-Prix Chicane Pit-Wall',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'pit_wall_barrier'],
    sceneTags: ['racing', 'grand_prix', 'chicane', 'pit_wall', 'track', 'motorsport', 'banked'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gp_crimson', options: ['gp_crimson', 'monaco_cobalt', 'night_street_gp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bankAngleDeg: { type: 'number', group: 'proportion', default: 10, min: 4, max: 16, step: 2 },
        kerbSegments: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasTimingGantry: { type: 'boolean', group: 'structure', default: true },
        hasTireWall: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Grand-Prix Chicane',
            values: { colorway: 'gp_crimson', accentColor: '', bankAngleDeg: 10, kerbSegments: 8, hasTimingGantry: true, hasTireWall: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Bank Open Chicane',
            values: { colorway: 'gp_crimson', accentColor: '', bankAngleDeg: 4, kerbSegments: 6, hasTimingGantry: false, hasTireWall: false, nightMode: false }
        },
        grand_max: {
            label: 'High-Bank Monaco Pit-Wall',
            values: { colorway: 'monaco_cobalt', accentColor: '', bankAngleDeg: 16, kerbSegments: 10, hasTimingGantry: true, hasTireWall: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Street Circuit',
            values: { colorway: 'night_street_gp', accentColor: '#00E5FF', bankAngleDeg: 12, kerbSegments: 8, hasTimingGantry: true, hasTireWall: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Apex Tire-Wall Bypass',
            values: { colorway: 'monaco_cobalt', accentColor: '#FF9E2C', bankAngleDeg: 8, kerbSegments: 8, hasTimingGantry: false, hasTireWall: true, nightMode: false }
        }
    },
    relatedAssets: ['gp_formula_apex_racer', 'pit_lane_garage_bay', 'racing_start_finish_arch', 'banked_hairpin_curve_8m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gp_crimson', 'monaco_cobalt', 'night_street_gp'], 'gp_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bankAngleDeg = clamp(options.bankAngleDeg, 4, 16, 10);
    const kerbSegments = clampInt(options.kerbSegments, 6, 10, 8);
    const hasTimingGantry = options.hasTimingGantry !== undefined ? Boolean(options.hasTimingGantry) : true;
    const hasTireWall = options.hasTireWall !== undefined ? Boolean(options.hasTireWall) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bankAngleDeg, kerbSegments, hasTimingGantry, hasTireWall, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        gp_crimson: {
            asphalt: '#2B3038',
            concrete: '#8A919C',
            pitApron: '#6E7580',
            kerbPrimary: '#C93B4B',
            kerbAlt: '#F2F4F7',
            stripe: '#F5EFE0',
            pitStripe: '#D4A24C',
            rubber: '#23272E',
            metal: '#B4C0CC',
            darkSteel: '#3A414A',
            glow: '#FF3B3B',
            ledStrip: '#FF9E2C'
        },
        monaco_cobalt: {
            asphalt: '#2E343D',
            concrete: '#9298A3',
            pitApron: '#757C87',
            kerbPrimary: '#2F6FD6',
            kerbAlt: '#F4F6FA',
            stripe: '#F2C94C',
            pitStripe: '#2F6FD6',
            rubber: '#252930',
            metal: '#BCC8D4',
            darkSteel: '#3C4450',
            glow: '#FF9E2C',
            ledStrip: '#00E5FF'
        },
        night_street_gp: {
            asphalt: '#1E232B',
            concrete: '#4E5663',
            pitApron: '#3D4450',
            kerbPrimary: '#00B8D4',
            kerbAlt: '#E6EEF5',
            stripe: '#E0F7FA',
            pitStripe: '#00E5FF',
            rubber: '#1A1E24',
            metal: '#8A96A6',
            darkSteel: '#2B323C',
            glow: '#00E5FF',
            ledStrip: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gp_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ledHex = resolveHex(accentColor, pal.ledStrip);

    const bankRad = (bankAngleDeg * Math.PI) / 180;
    const innerTrackX = 1.65;
    const outerTrackX = -3.25;
    const trackW = innerTrackX - outerTrackX;
    const bankRise = trackW * Math.tan(bankRad);
    const baseH = 0.24;
    const outerDeckY = baseH + bankRise;
    const deckCenterY = baseH + (innerTrackX / trackW) * bankRise;

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        baseH,
        innerTrackX,
        outerTrackX,
        trackW,
        bankRad,
        bankRise,
        outerDeckY,
        deckCenterY,
        pitWallX: 1.82,
        pitWallH: 1.12,
        outerWallX: -3.72,
        outerWallH: 0.94,
        gantryY: Math.max(3.55, outerDeckY + 2.25),
        gantryZ: 0.95,
        kerbSegments,
        smoothness: roleProfile.smoothness || 2.45
    });

    const evalTrackY = (x) => {
        const t = clamp((L.innerTrackX - x) / L.trackW, 0, 1, 0);
        return L.baseH + t * L.bankRise;
    };

    const matAsphalt = makeMat('mat_gp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matConcrete = makeMat('mat_gp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.82, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPitApron = makeMat('mat_gp_pit_apron', 'stone_mineral', {
        color: pal.pitApron, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matKerbPrimary = makeMat('mat_gp_kerb_primary', 'primary_surface', {
        color: pal.kerbPrimary, roughness: 0.52, metalness: 0.04
    });
    const matKerbAlt = makeMat('mat_gp_kerb_alt', 'cloth_accent', {
        color: pal.kerbAlt, roughness: 0.56, metalness: 0.02
    });
    const matStripe = makeMat('mat_gp_stripe', 'primary_surface', {
        color: pal.stripe, roughness: 0.58, metalness: 0.02
    });
    const matPitStripe = makeMat('mat_gp_pit_stripe', 'secondary_trim', {
        color: pal.pitStripe, roughness: 0.54, metalness: 0.04
    });
    const matRubber = makeMat('mat_gp_tire_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.03,
        microTexture: true, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_gp_steel', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkSteel = makeMat('mat_gp_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCarbon = makeMat('mat_gp_carbon', 'secondary_trim', {
        color: '#252A33', roughness: 0.28, metalness: 0.24,
        microTexture: true, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_gp_visor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matSignalGlow = makeMat('mat_gp_signal_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLedStrip = makeMat('mat_gp_led_strip', 'emissive_core', {
        color: ledHex, roughness: 0.16, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalGantry = makeCanvasDecal('mat_decal_gp_gantry', (ctx, w, h) => {
        ctx.fillStyle = '#181C24';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbPrimary;
        ctx.fillRect(0, 0, w, 16);
        ctx.fillRect(0, h - 16, w, 16);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SECTOR 2  •  CHICANE  •  PIT EXIT', w * 0.5, h * 0.48, w * 0.90);
        ctx.fillStyle = pal.pitStripe;
        ctx.font = 'bold 20px monospace';
        ctx.fillText('APEX BANKING  //  DRS ZONE AHEAD', w * 0.5, h * 0.78, w * 0.86);
    }, {
        width: 512, height: 128, roughness: 0.36, metalness: 0.08, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
    });

    const decalPitWall = makeCanvasDecal('mat_decal_gp_pitwall', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbPrimary;
        ctx.fillRect(0, 0, 56, h);
        ctx.fillRect(w - 56, 0, 56, h);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRAND PRIX  //  PIT WALL', w * 0.5, h * 0.52, w * 0.74);
    }, {
        width: 512, height: 128, roughness: 0.48, metalness: 0.04, transparent: false
    });

    const decalTelemetry = makeCanvasDecal('mat_decal_gp_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0D131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('LAP 42 / 58   P1  1:18.402', 24, 46, w - 48);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(24, 150);
        ctx.lineTo(110, 96);
        ctx.lineTo(200, 122);
        ctx.lineTo(295, 78);
        ctx.lineTo(395, 118);
        ctx.lineTo(486, 86);
        ctx.stroke();
        ctx.fillStyle = '#6EE7B7';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('TIRE TEMP 96C  •  PIT OPEN', 24, 214, w - 48);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.06, transparent: false,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gp_crimson;
        const g = rHex(applied.accentColor, p.glow);
        const lHex = rHex(applied.accentColor, p.ledStrip);
        if (matByName.mat_gp_asphalt) matByName.mat_gp_asphalt.color.set(p.asphalt);
        if (matByName.mat_gp_concrete) matByName.mat_gp_concrete.color.set(p.concrete);
        if (matByName.mat_gp_pit_apron) matByName.mat_gp_pit_apron.color.set(p.pitApron);
        if (matByName.mat_gp_kerb_primary) matByName.mat_gp_kerb_primary.color.set(p.kerbPrimary);
        if (matByName.mat_gp_kerb_alt) matByName.mat_gp_kerb_alt.color.set(p.kerbAlt);
        if (matByName.mat_gp_stripe) matByName.mat_gp_stripe.color.set(p.stripe);
        if (matByName.mat_gp_pit_stripe) matByName.mat_gp_pit_stripe.color.set(p.pitStripe);
        if (matByName.mat_gp_tire_rubber) matByName.mat_gp_tire_rubber.color.set(p.rubber);
        if (matByName.mat_gp_steel) matByName.mat_gp_steel.color.set(p.metal);
        if (matByName.mat_gp_dark_steel) matByName.mat_gp_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_gp_signal_glow) {
            matByName.mat_gp_signal_glow.color.set(g);
            setDayEmissive(matByName.mat_gp_signal_glow, g, 0.25);
            setNightEmissive(matByName.mat_gp_signal_glow, g, 1.55);
        }
        if (matByName.mat_gp_led_strip) {
            matByName.mat_gp_led_strip.color.set(lHex);
            setDayEmissive(matByName.mat_gp_led_strip, lHex, 0.22);
            setNightEmissive(matByName.mat_gp_led_strip, lHex, 1.45);
        }
    });

    // 1. Foundation Embankment Wedge (exact 8.000m Z span, flush seams)
    const bevelZ = 0.004;
    const extDepth = L.snap - bevelZ * 2;
    const embankmentPts = [
        [-4.0, 0.0],
        [4.0, 0.0],
        [4.0, L.baseH - 0.08],
        [L.innerTrackX, L.baseH - 0.08],
        [L.outerTrackX, L.outerDeckY - 0.08],
        [-4.0, L.outerDeckY - 0.08]
    ];
    const foundation = markNamedPart(makeMesh(
        'track_banked_foundation',
        makeBeveledExtrude(embankmentPts, extDepth, 0.004, { axis: 'z', bevelDepth: bevelZ, bevelSegments: 1 }),
        matConcrete
    ));
    animGroup.add(foundation);

    // Outer embankment structural buttress ribs (back_34 / outer silhouette detail)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, Math.max(0.28, L.outerDeckY - 0.14), 0.34, 0.015, 1, 2.5));
    for (const rz of [-2.8, -0.95, 0.95, 2.8]) {
        const rib = makeMesh(`outer_embankment_rib_${rz}`, ribGeo, matConcrete);
        rib.position.set(-3.93, (L.outerDeckY - 0.10) * 0.5, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 2. Banked Racing Asphalt Deck (exact 8.000m Z span)
    const asphaltPts = [
        [L.outerTrackX, L.outerDeckY - 0.095],
        [L.innerTrackX, L.baseH - 0.095],
        [L.innerTrackX, L.baseH],
        [L.outerTrackX, L.outerDeckY]
    ];
    const asphaltDeck = markNamedPart(makeMesh(
        'track_banked_asphalt',
        makeBeveledExtrude(asphaltPts, extDepth, 0.004, { axis: 'z', bevelDepth: bevelZ, bevelSegments: 1 }),
        matAsphalt
    ));
    animGroup.add(asphaltDeck);

    // 3. Pit-Lane Concrete Apron (+X) & Outer Run-Off Terrace (-X)
    const pitApronW = 4.0 - (L.innerTrackX + 0.01);
    const pitApron = markNamedPart(makeMesh(
        'pit_lane_apron',
        makeRoundedBox(pitApronW, 0.10, L.snap, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matPitApron
    ));
    pitApron.position.set(L.innerTrackX + 0.01 + pitApronW * 0.5, L.baseH - 0.05, 0);
    animGroup.add(pitApron);

    const outerTerraceW = 4.0 + (L.outerTrackX - 0.01);
    const outerTerrace = markNamedPart(makeMesh(
        'outer_runoff_terrace',
        makeRoundedBox(outerTerraceW, 0.10, L.snap, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matConcrete
    ));
    outerTerrace.position.set(-4.0 + outerTerraceW * 0.5, L.outerDeckY - 0.05, 0);
    animGroup.add(outerTerrace);

    // 4. Solid Raised Road Markings (>= 0.014m thick, NO polygonOffset)
    const dashCount = 4;
    const dashLen = (L.snap / dashCount) * 0.50;
    const dashGeo = makeRoundedBox(0.14, 0.018, dashLen, 0.004, 1, 2.6);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.halfSnap + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`track_center_dash_${i + 1}`, dashGeo, matStripe);
        dash.position.set(-0.80, evalTrackY(-0.80) + 0.007, dz);
        dash.rotation.z = -L.bankRad;
        animGroup.add(dash);
    }
    dashGeo.dispose();

    const edgeLineGeo = makeRoundedBox(0.11, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    for (const [tag, lx] of [['outer', L.outerTrackX + 0.34], ['inner', L.innerTrackX - 0.36]]) {
        const line = makeMesh(`track_edge_line_${tag}`, edgeLineGeo, matStripe);
        line.position.set(lx, evalTrackY(lx) + 0.006, 0);
        line.rotation.z = -L.bankRad;
        animGroup.add(line);
    }
    edgeLineGeo.dispose();

    const pitBlendLine = makeMesh(
        'pit_exit_blend_line',
        makeRoundedBox(0.14, 0.016, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matPitStripe
    );
    pitBlendLine.position.set(2.96, L.baseH + 0.008, 0);
    animGroup.add(pitBlendLine);

    // 5. Alternating Chamfered Apex Kerbs (Outer & Inner Chicane)
    const kerbLen = L.snap / L.kerbSegments;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.068, kerbLen - 0.012, 0.012, 1, 2.3));
    for (let i = 0; i < L.kerbSegments; i++) {
        const kz = -L.halfSnap + (i + 0.5) * kerbLen;
        const kMat = i % 2 === 0 ? matKerbPrimary : matKerbAlt;

        const outerKerbX = L.outerTrackX + 0.14;
        const kOut = makeMesh(`chicane_kerb_outer_${i + 1}`, kerbGeo, kMat);
        kOut.position.set(outerKerbX, evalTrackY(outerKerbX) + 0.018, kz);
        kOut.rotation.z = -L.bankRad;
        animGroup.add(kOut);

        const innerKerbX = L.innerTrackX - 0.16;
        const kIn = makeMesh(`chicane_kerb_inner_${i + 1}`, kerbGeo, kMat);
        kIn.position.set(innerKerbX, evalTrackY(innerKerbX) + 0.018, kz);
        kIn.rotation.z = -L.bankRad;
        animGroup.add(kIn);
    }
    kerbGeo.dispose();

    // 6. Recessed Cast-Iron Trackside Storm Drains
    const drainGeo = makeRecessedPanel(0.32, 0.05, 0.56, 0.04, 0.036, 0.006, { upAxis: '+y' });
    for (const [idx, dz] of [-2.1, 2.1].entries()) {
        const drainTrack = markNamedPart(makeMesh(`track_storm_drain_${idx + 1}`, drainGeo, matDarkSteel));
        const dx = L.innerTrackX - 0.52;
        drainTrack.position.set(dx, evalTrackY(dx) - 0.018, dz);
        drainTrack.rotation.z = -L.bankRad;
        animGroup.add(drainTrack);
    }
    const pitDrain = makeMesh('pit_apron_drain', drainGeo, matDarkSteel);
    pitDrain.position.set(3.58, L.baseH - 0.018, -1.6);
    animGroup.add(pitDrain);
    drainGeo.dispose();

    // 7. Grand-Prix Jersey Pit-Wall (+X) & Outer Retaining Safety Barrier (-X)
    const pitWallPts = [
        [L.pitWallX - 0.24, L.baseH - 0.04],
        [L.pitWallX + 0.22, L.baseH - 0.04],
        [L.pitWallX + 0.22, L.baseH + L.pitWallH],
        [L.pitWallX - 0.12, L.baseH + L.pitWallH],
        [L.pitWallX - 0.14, L.baseH + 0.34],
        [L.pitWallX - 0.24, L.baseH + 0.18]
    ];
    const pitWall = markNamedPart(makeMesh(
        'gp_pit_wall_barrier',
        makeBeveledExtrude(pitWallPts, extDepth, 0.004, { axis: 'z', bevelDepth: bevelZ, bevelSegments: 1 }),
        matConcrete
    ));
    animGroup.add(pitWall);

    // Pit-Wall Track-Facing Sponsor Board Panel + Decal
    const wallSignHost = markNamedPart(makeMesh(
        'pit_wall_sign_panel',
        makeRoundedBox(0.035, 0.44, 3.20, 0.008, 1, 2.5),
        matDarkSteel
    ));
    wallSignHost.position.set(L.pitWallX - 0.135, L.baseH + 0.78, -1.15);
    animGroup.add(wallSignHost);
    mountSurfaceDecal('decal_pit_wall_sponsor', wallSignHost, decalPitWall, [3.08, 0.38], {
        face: '-x', surfaceOffset: 0.0045
    });

    // Pit-Wall Recessed Night LED Safety Strip (localized accent)
    const pitLedStrip = makeMesh(
        'pit_wall_led_strip',
        makeRoundedBox(0.032, 0.042, L.snap - 0.12, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matLedStrip,
        false
    );
    pitLedStrip.position.set(L.pitWallX - 0.125, L.baseH + L.pitWallH - 0.06, 0);
    animGroup.add(pitLedStrip);

    // Pit-Wall Catch-Fence Stanchions & Tension Cables
    const fencePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 1.38, 0.068, 0.010, 1, 2.5));
    const fenceArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.46, 0.056, 0.008, 1, 2.5));
    for (let i = 0; i < 5; i++) {
        const fz = -3.2 + i * 1.6;
        const post = makeMesh(`pit_fence_post_${i + 1}`, fencePostGeo, matSteel);
        post.position.set(L.pitWallX + 0.04, L.baseH + L.pitWallH + 0.65, fz);
        animGroup.add(post);

        const arm = makeMesh(`pit_fence_arm_${i + 1}`, fenceArmGeo, matSteel);
        arm.position.set(L.pitWallX - 0.10, L.baseH + L.pitWallH + 1.48, fz);
        arm.rotation.z = 0.56;
        animGroup.add(arm);
    }
    fencePostGeo.dispose();
    fenceArmGeo.dispose();

    const cableGeo = makeRoundedBox(0.028, 0.028, L.snap, 0.005, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    for (const [idx, cy] of [0.38, 0.82, 1.24].entries()) {
        const cable = makeMesh(`pit_fence_cable_${idx + 1}`, cableGeo, matSteel);
        cable.position.set(L.pitWallX + 0.02, L.baseH + L.pitWallH + cy, 0);
        animGroup.add(cable);
    }
    cableGeo.dispose();

    // Outer Retaining Safety Barrier Wall (-X)
    const outerWall = markNamedPart(makeMesh(
        'outer_chicane_safety_wall',
        makeRoundedBox(0.34, L.outerWallH, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matConcrete
    ));
    outerWall.position.set(L.outerWallX, L.outerDeckY + L.outerWallH * 0.5 - 0.04, 0);
    animGroup.add(outerWall);

    const outerRailBeam = markNamedPart(makeMesh(
        'outer_guardrail_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.24, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matSteel
    ));
    outerRailBeam.position.set(L.outerWallX + 0.19, L.outerDeckY + 0.54, 0);
    animGroup.add(outerRailBeam);

    // Trackside Apex Reflector Studs (localized night readability)
    const studGeo = makeRoundedBox(0.08, 0.032, 0.12, 0.008, 1, 2.4);
    for (const sz of [-2.8, 0, 2.8]) {
        const studOut = makeMesh(`apex_stud_outer_${sz}`, studGeo, matSignalGlow, false);
        studOut.position.set(L.outerWallX + 0.23, L.outerDeckY + 0.78, sz);
        animGroup.add(studOut);
    }
    studGeo.dispose();

    // 8. Race-Engineer Telemetry Pod (Asymmetric Hero Detail on Pit-Lane side)
    const podZ = -1.35;
    const podX = L.pitWallX + 0.56;
    const podBase = markNamedPart(makeMesh(
        'pit_telemetry_pod_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 1.02, 1.48, 0.024, 2, 2.5)),
        matCarbon
    ));
    podBase.position.set(podX, L.baseH + 0.49, podZ);
    animGroup.add(podBase);

    const podScreenHousing = markNamedPart(makeMesh(
        'pit_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.48, 1.18, 0.020, 2, 2.5)),
        matDarkSteel
    ));
    podScreenHousing.position.set(podX - 0.08, L.baseH + 1.20, podZ);
    podScreenHousing.rotation.z = -0.22;
    animGroup.add(podScreenHousing);

    mountSurfaceDecal('decal_pit_telemetry_screen', podScreenHousing, decalTelemetry, [1.04, 0.40], {
        face: '+x', surfaceOffset: 0.0045
    });

    const podHood = makeMesh(
        'pit_telemetry_canopy',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92, 0.08, 1.62, 0.018, 2, 2.5)),
        matKerbPrimary
    );
    podHood.position.set(podX + 0.04, L.baseH + 1.98, podZ);
    animGroup.add(podHood);

    const podVisor = makeMesh(
        'pit_telemetry_windscreen',
        makeRoundedBox(0.03, 0.52, 1.44, 0.008, 1, 2.5),
        matGlass,
        false
    );
    podVisor.position.set(podX - 0.34, L.baseH + 1.68, podZ);
    animGroup.add(podVisor);

    for (const [idx, pz] of [podZ - 0.66, podZ + 0.66].entries()) {
        makeStrutBetween(`pod_pillar_l_${idx + 1}`, [podX - 0.28, L.baseH + 0.96, pz], [podX - 0.30, L.baseH + 1.98, pz], 0.032, matSteel, { embed: 0.03, parent: animGroup });
        makeStrutBetween(`pod_pillar_r_${idx + 1}`, [podX + 0.28, L.baseH + 0.96, pz], [podX + 0.36, L.baseH + 1.98, pz], 0.032, matSteel, { embed: 0.03, parent: animGroup });
    }

    // 9. Lean Tire-Barrier Stacks (hasTireWall structure knob — radialSeg: 7, tubularSeg: 10)
    if (hasTireWall) {
        const rTire = 0.23;
        const rTube = 0.092;
        const tireGeo = new THREE.TorusGeometry(rTire, rTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const stackZs = [-3.0, -1.8, -0.6, 0.6, 1.8, 3.0];
        const stackX = L.outerWallX + 0.44;
        for (let s = 0; s < stackZs.length; s++) {
            const sz = stackZs[s];
            for (let tier = 0; tier < 3; tier++) {
                const ty = L.outerDeckY + rTube * 0.85 + tier * (rTube * 1.82);
                const tire = makeMesh(`tire_barrier_s${s + 1}_t${tier + 1}`, tireGeo, matRubber);
                tire.position.set(stackX, ty, sz);
                animGroup.add(tire);
            }
        }
        tireGeo.dispose();

        const beltFascia = markNamedPart(makeMesh(
            'tire_barrier_fascia_belt',
            makeRoundedBox(0.055, 0.44, 6.56, 0.010, 1, 2.4),
            matKerbPrimary
        ));
        beltFascia.position.set(stackX + rTire + rTube - 0.02, L.outerDeckY + 0.30, 0);
        animGroup.add(beltFascia);
    }

    // 10. Cantilevered Overhead Timing & Sector Light Gantry (hasTimingGantry structure knob)
    if (hasTimingGantry) {
        const mastX = L.pitWallX + 0.28;
        const gz = L.gantryZ;

        const mastPlinth = markNamedPart(makeMesh(
            'gantry_mast_plinth',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.52, 0.64, 0.020, 2, 2.5)),
            matDarkSteel
        ));
        mastPlinth.position.set(mastX, L.baseH + 0.22, gz);
        animGroup.add(mastPlinth);

        const mastCol = markNamedPart(makeMesh(
            'gantry_main_mast',
            bakeConvexEdgeHighlight(makeRoundedBox(0.30, L.gantryY - L.baseH + 0.24, 0.32, 0.018, 2, 2.5)),
            matSteel
        ));
        mastCol.position.set(mastX, L.baseH + (L.gantryY - L.baseH + 0.24) * 0.5, gz);
        animGroup.add(mastCol);

        // Diagonal truss knee brace from mast to overhead cantilever
        makeStrutBetween(
            'gantry_knee_brace',
            [mastX - 0.06, L.gantryY - 1.15, gz],
            [mastX - 1.45, L.gantryY - 0.08, gz],
            0.055,
            matDarkSteel,
            { embed: 0.04, parent: animGroup }
        );

        const beamSpan = 4.65;
        const beamCenterX = mastX - beamSpan * 0.5 + 0.16;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_timing_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamSpan, 0.62, 0.42, 0.022, 2, 2.5)),
            matDarkSteel
        ));
        gantryBeam.position.set(beamCenterX, L.gantryY, gz);
        animGroup.add(gantryBeam);

        // 512x128px Timing Billboards on BOTH +Z (front_34) and -Z (back_34) faces
        mountSurfaceDecal('decal_gantry_front', gantryBeam, decalGantry, [beamSpan - 0.36, 0.50], {
            face: '+z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('decal_gantry_back', gantryBeam, decalGantry, [beamSpan - 0.36, 0.50], {
            face: '-z', surfaceOffset: 0.0045
        });

        // 5-Pod FIA Sector/Start Light Cluster suspended under gantry beam
        const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.36, 0.22, 0.016, 1, 2.5));
        const lensGeo = makeRoundedBox(0.14, 0.14, 0.04, 0.014, 1, 2.4);
        for (let p = 0; p < 5; p++) {
            const px = beamCenterX - 1.20 + p * 0.56;
            const housing = makeMesh(`gantry_light_pod_${p + 1}`, podHousingGeo, matCarbon);
            housing.position.set(px, L.gantryY - 0.44, gz);
            animGroup.add(housing);

            const lensF = makeMesh(`gantry_light_lens_f_${p + 1}`, lensGeo, matSignalGlow, false);
            lensF.position.set(px, L.gantryY - 0.44, gz + 0.11);
            animGroup.add(lensF);

            const lensB = makeMesh(`gantry_light_lens_b_${p + 1}`, lensGeo, matSignalGlow, false);
            lensB.position.set(px, L.gantryY - 0.44, gz - 0.11);
            animGroup.add(lensB);
        }
        podHousingGeo.dispose();
        lensGeo.dispose();
    }

    // 11. Modular 8.0m Road/Track Ports & Colliders
    addSocket('entry_port', animGroup, [0, L.deckCenterY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckCenterY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([foundation, asphaltDeck, pitApron, outerTerrace], {
        name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(pitWall, {
        name: 'col_pit_wall', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(outerWall, {
        name: 'col_outer_barrier', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}