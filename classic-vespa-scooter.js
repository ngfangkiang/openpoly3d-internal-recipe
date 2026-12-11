// Asset: classic_vespa_scooter | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Single-Root Kinematic Tree
// Iconic Italian step-through motor scooter with teardrop cowls, trailing-link fork & hinged saddle

export const meta = {
    id: 'classic_vespa_scooter',
    name: 'Classic Vespa Scooter',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'openable_storage'],
    sceneTags: ['vehicle', 'scooter', 'vespa', 'retro', 'italian', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_gelato', options: ['mint_gelato', 'roma_crimson', 'amalfi_ivory', 'midnight_mod'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasWindshield: { type: 'boolean', group: 'structure', default: false },
        hasRearRack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Gelato Classic', values: { colorway: 'mint_gelato', accentColor: '', hasWindshield: false, hasRearRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Café', values: { colorway: 'roma_crimson', accentColor: '', hasWindshield: false, hasRearRack: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Touring Open', values: { colorway: 'amalfi_ivory', accentColor: '', hasWindshield: true, hasRearRack: true, openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Midnight Mod Night', values: { colorway: 'midnight_mod', accentColor: '#FFE08A', hasWindshield: true, hasRearRack: false, openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amalfi Cruiser', values: { colorway: 'amalfi_ivory', accentColor: '#FF9E2C', hasWindshield: true, hasRearRack: true, openAmount: 0.4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['retro_scooter_helmet', 'italian_cafe_terrace', 'cobblestone_piazza_road', 'vinyl_scooter_rider'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildVehicleWheel, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mint_gelato', 'roma_crimson', 'amalfi_ivory', 'midnight_mod'], 'mint_gelato');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasWindshield = options.hasWindshield !== undefined ? Boolean(options.hasWindshield) : false;
    const hasRearRack = options.hasRearRack !== undefined ? Boolean(options.hasRearRack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasWindshield, hasRearRack, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_gelato: { body: '#8ED3C7', seat: '#8C5230', seatPipe: '#FFF6E5', rim: '#EEF5FB', caliper: '#D4A24C', stripe: '#FFF6E5', light: '#FFF2CC' },
        roma_crimson: { body: '#C93B4B', seat: '#3E2723', seatPipe: '#D4A24C', rim: '#D6DFE8', caliper: '#E63946', stripe: '#FFF6E5', light: '#FFF2CC' },
        amalfi_ivory: { body: '#F4ECDC', seat: '#9A5B32', seatPipe: '#5A3A22', rim: '#D4A24C', caliper: '#C93B4B', stripe: '#2F6FD6', light: '#FFF2CC' },
        midnight_mod: { body: '#24344D', seat: '#6B3D24', seatPipe: '#D4A24C', rim: '#C2CDD8', caliper: '#00E5FF', stripe: '#FF9E2C', light: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_gelato;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        S,
        rWheel: 0.26 * S,
        tireW: 0.135 * S,
        frontAxleZ: 0.64 * S,
        rearAxleZ: -0.64 * S,
        floorY: 0.25 * S,
        floorThick: 0.072 * S,
        floorHalfW: 0.23 * S,
        floorFrontZ: 0.32 * S,
        floorRearZ: -0.24 * S,
        legShieldTopY: 0.94 * S,
        legShieldTopZ: 0.52 * S,
        headtubeY: 1.00 * S,
        headtubeZ: 0.56 * S,
        handlebarHalfW: 0.36 * S,
        seatHingeY: 0.74 * S,
        seatHingeZ: -0.06 * S,
        seatLen: 0.66 * S,
        seatW: 0.30 * S,
        seatTopY: 0.85 * S,
        cowlOffsetX: 0.215 * S,
        rHeadlight: 0.088 * S,
        rSpeedo: 0.056 * S,
        rGrip: 0.022 * S
    });

    const matBody = makeMat('mat_vespa_body', 'primary_surface', {
        color: pal.body, roughness: roleProfile.roughnessLadder.armorOrPaint || 0.20,
        metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matSeat = makeMat('mat_vespa_seat', 'cloth_accent', {
        color: pal.seat, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matSeatPipe = makeMat('mat_vespa_seat_pipe', 'cloth_accent', {
        color: pal.seatPipe, roughness: 0.68, metalness: 0.03
    });
    const matTrim = makeMat('mat_vespa_trim', 'secondary_trim', {
        color: '#23272F', roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matEngine = makeMat('mat_vespa_engine', 'metal_hardware', {
        color: '#5A626E', roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_vespa_chrome', 'metal_hardware', {
        color: '#DCE5EE', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_vespa_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTire = makeMat('mat_vespa_tire', 'secondary_trim', {
        color: '#1E2229', roughness: 0.89, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matRim = makeMat('mat_vespa_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_vespa_rotor', 'metal_hardware', {
        color: '#737B87', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matCaliper = makeMat('mat_vespa_caliper', 'primary_surface', {
        color: pal.caliper, roughness: 0.28, metalness: 0.22, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_vespa_glass', 'glass_clear', {
        color: '#B8E4F8', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matHeadlight = makeMat('mat_vespa_headlight', 'emissive_core', {
        color: lightHex, roughness: 0.10, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_vespa_taillight', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matAmber = makeMat('mat_vespa_amber', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.16, metalness: 0.05,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: false
    });

    const matSpeedoDecal = makeCanvasDecal('decal_vespa_speedo', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B303A';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
            const rIn = i % 2 === 0 ? rad * 0.68 : rad * 0.78;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#252A34';
            ctx.lineWidth = i % 2 === 0 ? w * 0.022 : w * 0.012;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.88, cy + Math.sin(ang) * rad * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#252A34';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('KM/H', cx, cy + rad * 0.44, rad * 1.1);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - rad * 0.46, cy - rad * 0.28);
        ctx.stroke();
        ctx.fillStyle = '#252A34';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFE8B0', nightEmissiveIntensity: 0.85
    });

    const matBadgeDecal = makeCanvasDecal('decal_vespa_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#24344D';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76, w * 0.14);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.fillStyle = '#009246';
        ctx.fillRect(w * 0.16, h * 0.22, w * 0.22, h * 0.14);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(w * 0.39, h * 0.22, w * 0.22, h * 0.14);
        ctx.fillStyle = '#CE2B37';
        ctx.fillRect(w * 0.62, h * 0.22, w * 0.22, h * 0.14);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `italic bold ${Math.round(h * 0.28)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VESPA', w * 0.5, h * 0.62, w * 0.72);
    }, { width: 512, height: 256, roughness: 0.24, metalness: 0.35 });

    const matPlateDecal = makeCanvasDecal('decal_vespa_plate', (ctx, w, h) => {
        ctx.fillStyle = '#F7F8FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E4DB7';
        ctx.fillRect(0, 0, w * 0.16, h);
        ctx.strokeStyle = '#252A34';
        ctx.lineWidth = w * 0.03;
        ctx.strokeRect(w * 0.015, h * 0.02, w * 0.97, h * 0.96);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IT', w * 0.08, h * 0.74, w * 0.14);
        ctx.fillStyle = '#1F242C';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.fillText('RM·46', w * 0.58, h * 0.36, w * 0.74);
        ctx.font = `bold ${Math.round(h * 0.28)}px monospace`;
        ctx.fillText('VESPA', w * 0.58, h * 0.72, w * 0.74);
    }, { width: 512, height: 320, transparent: false, roughness: 0.34, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_gelato;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_vespa_body) matByName.mat_vespa_body.color.set(p.body);
        if (matByName.mat_vespa_seat) matByName.mat_vespa_seat.color.set(p.seat);
        if (matByName.mat_vespa_seat_pipe) matByName.mat_vespa_seat_pipe.color.set(p.seatPipe);
        if (matByName.mat_vespa_rim) matByName.mat_vespa_rim.color.set(p.rim);
        if (matByName.mat_vespa_caliper) matByName.mat_vespa_caliper.color.set(p.caliper);
        if (matByName.mat_vespa_headlight) {
            matByName.mat_vespa_headlight.color.set(lx);
            setDayEmissive(matByName.mat_vespa_headlight, lx, 0.28);
            setNightEmissive(matByName.mat_vespa_headlight, lx, 1.55);
        }
    });

    // ---- 1. Single-Root Kinematic Chassis ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-18, 18] }
    }));

    // Step-through floorboard deck + center tunnel spine + rubber foot rails
    const floorDeck = markNamedPart(makeMesh('vespa_floorboard', bakeConvexEdgeHighlight(
        makeRoundedBox(L.floorHalfW * 2, L.floorThick, L.floorFrontZ - L.floorRearZ, 0.022 * S, 2, 2.4)
    ), matBody));
    floorDeck.position.set(0, L.floorY, (L.floorFrontZ + L.floorRearZ) * 0.5);
    chassisPivot.add(floorDeck);

    const tunnelSpine = makeMesh('vespa_center_tunnel', bakeConvexEdgeHighlight(
        makeRoundedBox(0.11 * S, 0.085 * S, L.floorFrontZ - L.floorRearZ + 0.04 * S, 0.028 * S, 2, 2.5)
    ), matBody);
    tunnelSpine.position.set(0, L.floorY + 0.048 * S, (L.floorFrontZ + L.floorRearZ) * 0.5);
    chassisPivot.add(tunnelSpine);

    for (const sgn of [-1, 1]) {
        for (const [idx, ox] of [0.105 * S, 0.175 * S].entries()) {
            const strip = makeMesh(`floor_strip_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, makeRoundedBox(0.024 * S, 0.014 * S, 0.44 * S, 0.005 * S, 1, 2.5), matTrim);
            strip.position.set(sgn * ox, L.floorY + L.floorThick * 0.5 + 0.004 * S, 0.04 * S);
            chassisPivot.add(strip);
        }
        const edgeRail = makeMesh(`floor_chrome_rail_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.50 * S, 0.007 * S, 1, 2.4), matChrome);
        edgeRail.position.set(sgn * (L.floorHalfW + 0.004 * S), L.floorY + 0.008 * S, 0.04 * S);
        chassisPivot.add(edgeRail);
    }

    // Iconic sweeping front legshield (apron) via lofted curved panel staying strictly clear of front wheel
    const legShieldGeo = makeLoftSurface(
        [
            [0, L.floorY + 0.01 * S, L.floorFrontZ - 0.02 * S],
            [0, 0.46 * S, 0.34 * S],
            [0, 0.68 * S, 0.41 * S],
            [0, L.legShieldTopY, L.legShieldTopZ]
        ],
        [
            { t: 0.0, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.24 * S },
            { t: 0.35, profile: 'rect', scaleX: 0.038 * S, scaleY: 0.28 * S },
            { t: 0.72, profile: 'rect', scaleX: 0.036 * S, scaleY: 0.26 * S },
            { t: 1.0, profile: 'rect', scaleX: 0.034 * S, scaleY: 0.16 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const legShield = markNamedPart(makeMesh('vespa_legshield', bakeConvexEdgeHighlight(legShieldGeo), matBody));
    chassisPivot.add(legShield);

    // Chrome perimeter beading along left & right edges of legshield
    for (const sgn of [-1, 1]) {
        const beadGeo = makeTaperedTube([
            [sgn * 0.24 * S, L.floorY + 0.015 * S, L.floorFrontZ - 0.01 * S],
            [sgn * 0.285 * S, 0.46 * S, 0.345 * S],
            [sgn * 0.265 * S, 0.68 * S, 0.415 * S],
            [sgn * 0.165 * S, L.legShieldTopY, L.legShieldTopZ]
        ], 0.012 * S, 12, 8);
        chassisPivot.add(makeMesh(`legshield_bead_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matChrome));
    }

    // Front horn-cast ("cravatta" tie) + 3 chrome horn grille louvers + front badge decal
    const hornCastGeo = makeLoftSurface(
        [
            [0, 0.56 * S, 0.40 * S],
            [0, 0.72 * S, 0.465 * S],
            [0, 0.91 * S, 0.545 * S]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.068 * S },
            { t: 0.5, profile: 'd_trim', scaleX: 0.048 * S, scaleY: 0.062 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.052 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] }
    );
    const hornCast = markNamedPart(makeMesh('vespa_horn_cast', bakeConvexEdgeHighlight(hornCastGeo), matBody));
    chassisPivot.add(hornCast);

    for (let i = 0; i < 3; i++) {
        const ly = (0.61 + i * 0.042) * S;
        const lz = (0.445 + i * 0.018) * S;
        const louver = makeMesh(`horn_louver_${i + 1}`, makeRoundedBox((0.088 - i * 0.008) * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6), matChrome);
        louver.position.set(0, ly, lz);
        louver.rotation.x = -0.34;
        chassisPivot.add(louver);
    }

    const badgePlaque = makeMesh('vespa_front_badge_plaque', makeRoundedBox(0.082 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5), matChrome);
    badgePlaque.position.set(0, 0.80 * S, 0.518 * S);
    badgePlaque.rotation.x = -0.34;
    chassisPivot.add(badgePlaque);
    mountSurfaceDecal('vespa_front_badge_decal', badgePlaque, matBadgeDecal, [0.072 * S, 0.036 * S], {
        face: '+z', surfaceOffset: 0.0045, parent: badgePlaque
    });

    // Front recessed turn signals integrated into legshield cheeks
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sigBezel = makeMesh(`front_signal_bezel_${tag}`, makeRoundedBox(0.054 * S, 0.092 * S, 0.024 * S, 0.010 * S, 2, 2.4), matChrome);
        sigBezel.position.set(sgn * 0.165 * S, 0.67 * S, 0.422 * S);
        sigBezel.rotation.set(-0.34, sgn * 0.12, 0);
        const sigLens = makeMesh(`front_signal_lens_${tag}`, makeRoundedBox(0.038 * S, 0.072 * S, 0.018 * S, 0.008 * S, 1, 2.5), matAmber, false);
        sigLens.position.set(sgn * 0.167 * S, 0.67 * S, 0.431 * S);
        sigLens.rotation.set(-0.34, sgn * 0.12, 0);
        chassisPivot.add(sigBezel, sigLens);
    }

    // Inner legshield glovebox + chrome latch facing rider (-Z)
    const glovebox = makeMesh('vespa_glovebox', makeRecessedPanel(0.36 * S, 0.24 * S, 0.11 * S, 0.022 * S, 0.028 * S, 0.010 * S, { face: '-z' }), matBody);
    glovebox.position.set(0, 0.64 * S, 0.34 * S);
    glovebox.rotation.x = -0.22;
    const gloveLatch = makeMesh('vespa_glovebox_latch', makeRoundedBox(0.032 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4), matChrome);
    gloveLatch.position.set(0, 0.72 * S, 0.292 * S);
    chassisPivot.add(glovebox, gloveLatch);

    // Steering column neck shroud connecting legshield top to headtube
    const neckCollar = makeMesh('vespa_neck_collar', makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.066 * S, 0.10 * S], [0.056 * S, 0.12 * S], [0, 0.12 * S]
    ], 14), matBody);
    neckCollar.position.set(0, 0.87 * S, 0.53 * S);
    neckCollar.rotation.x = -0.22;
    chassisPivot.add(neckCollar);

    // ---- 2. Rear Wasp-Waist Monocoque, Under-Seat Bay & Teardrop Side Cowls ----
    const seatPedestal = markNamedPart(makeMesh('vespa_seat_pedestal', bakeConvexEdgeHighlight(
        makeRoundedBox(0.30 * S, 0.44 * S, 0.30 * S, 0.055 * S, 2, 2.3)
    ), matBody));
    seatPedestal.position.set(0, 0.49 * S, -0.20 * S);
    chassisPivot.add(seatPedestal);

    // Upper rear deck above rear wheel (strictly >= 0.56 * S to clear 0.52 * S rear tire)
    const rearDeck = markNamedPart(makeMesh('vespa_rear_deck', bakeConvexEdgeHighlight(
        makeRoundedBox(0.34 * S, 0.16 * S, 0.76 * S, 0.048 * S, 2, 2.3)
    ), matBody));
    rearDeck.position.set(0, 0.65 * S, -0.54 * S);
    chassisPivot.add(rearDeck);

    // Recessed under-seat helmet storage tub (visible when seat lid opens via openAmount)
    const storageTub = markNamedPart(makeMesh('vespa_underseat_tub', makeRecessedPanel(
        0.24 * S, 0.11 * S, 0.46 * S, 0.024 * S, 0.075 * S, 0.008 * S, { upAxis: '+y' }
    ), matTrim));
    storageTub.position.set(0, 0.695 * S, -0.44 * S);
    chassisPivot.add(storageTub);

    const fuelCap = makeMesh('vespa_fuel_cap', makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 12), matBrass);
    fuelCap.position.set(0, 0.728 * S, -0.73 * S);
    chassisPivot.add(fuelCap);

    // Iconic bulbous left & right teardrop side cowls (outboard of rear wheel with >= 0.04*S lateral clearance)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cowlGeo = makeLoftSurface(
            [
                [sgn * 0.145 * S, 0.52 * S, -0.18 * S],
                [sgn * L.cowlOffsetX, 0.51 * S, -0.44 * S],
                [sgn * (L.cowlOffsetX - 0.012 * S), 0.52 * S, -0.70 * S],
                [sgn * 0.12 * S, 0.56 * S, -0.94 * S]
            ],
            [
                { t: 0.0, profile: 'circle', scaleX: 0.055 * S, scaleY: 0.115 * S },
                { t: 0.35, profile: 'circle', scaleX: 0.105 * S, scaleY: 0.175 * S },
                { t: 0.72, profile: 'circle', scaleX: 0.095 * S, scaleY: 0.155 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.082 * S }
            ],
            { tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        const cowl = markNamedPart(makeMesh(`vespa_cowl_${tag}`, bakeConvexEdgeHighlight(cowlGeo), matBody));
        chassisPivot.add(cowl);

        // Chrome side spear molding along each teardrop cowl
        const spearGeo = makeTaperedTube([
            [sgn * 0.21 * S, 0.55 * S, -0.24 * S],
            [sgn * (L.cowlOffsetX + 0.102 * S), 0.54 * S, -0.48 * S],
            [sgn * (L.cowlOffsetX + 0.082 * S), 0.55 * S, -0.72 * S],
            [sgn * 0.165 * S, 0.58 * S, -0.90 * S]
        ], [0.008 * S, 0.013 * S, 0.011 * S, 0.006 * S], 12, 8);
        chassisPivot.add(makeMesh(`cowl_chrome_trim_${tag}`, spearGeo, matChrome));

        // Rear turn signal pods
        const rSig = makeMesh(`rear_signal_${tag}`, makeRoundedBox(0.036 * S, 0.068 * S, 0.028 * S, 0.009 * S, 1, 2.5), matAmber, false);
        rSig.position.set(sgn * 0.145 * S, 0.57 * S, -0.935 * S);
        chassisPivot.add(rSig);
    }

    // Hero Asymmetry: Engine cooling louver vents + chrome exhaust muffler + kickstarter on right (-X)
    for (let i = 0; i < 4; i++) {
        const vent = makeMesh(`engine_cowl_vent_${i + 1}`, makeRoundedBox(0.016 * S, 0.012 * S, 0.12 * S, 0.004 * S, 1, 2.5), matTrim);
        vent.position.set(-(L.cowlOffsetX + 0.095 * S), (0.45 + i * 0.026) * S, -0.46 * S);
        chassisPivot.add(vent);
    }
    const exhaustPipeGeo = makeTaperedTube([
        [-0.08 * S, 0.30 * S, -0.34 * S],
        [-0.14 * S, 0.22 * S, -0.50 * S],
        [-0.16 * S, 0.23 * S, -0.68 * S]
    ], 0.022 * S, 10, 8);
    chassisPivot.add(makeMesh('vespa_exhaust_header', exhaustPipeGeo, matEngine));

    const mufflerGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.048 * S, 0.04 * S], [0.048 * S, 0.28 * S],
        [0.032 * S, 0.32 * S], [0.022 * S, 0.32 * S], [0.022 * S, 0.36 * S], [0, 0.36 * S]
    ], 12);
    mufflerGeo.rotateX(-Math.PI * 0.5);
    const muffler = markNamedPart(makeMesh('vespa_exhaust_muffler', mufflerGeo, matChrome));
    muffler.position.set(-0.165 * S, 0.235 * S, -0.64 * S);
    chassisPivot.add(muffler);

    const kickArm = makeStrutBetween('vespa_kickstart_arm', [-0.12 * S, 0.30 * S, -0.44 * S], [-0.24 * S, 0.33 * S, -0.52 * S], 0.012 * S, matChrome, { parent: chassisPivot });
    const kickPedal = makeMesh('vespa_kickstart_pedal', makeRoundedBox(0.075 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.4), matTrim);
    kickPedal.position.set(-0.27 * S, 0.33 * S, -0.52 * S);
    chassisPivot.add(kickPedal);

    // Rear tail apron, ruby taillight housing, and 512px Italian license plate
    const rearTailCap = makeMesh('vespa_rear_tail_cap', bakeConvexEdgeHighlight(
        makeRoundedBox(0.24 * S, 0.26 * S, 0.14 * S, 0.042 * S, 2, 2.3)
    ), matBody);
    rearTailCap.position.set(0, 0.57 * S, -0.89 * S);
    chassisPivot.add(rearTailCap);

    const tailBezel = makeMesh('vespa_taillight_bezel', makeRoundedBox(0.088 * S, 0.118 * S, 0.062 * S, 0.018 * S, 2, 2.4), matChrome);
    tailBezel.position.set(0, 0.63 * S, -0.955 * S);
    const tailLens = makeMesh('vespa_taillight_lens', makeRoundedBox(0.068 * S, 0.094 * S, 0.032 * S, 0.014 * S, 2, 2.5), matTailLight, false);
    tailLens.position.set(0, 0.625 * S, -0.978 * S);
    chassisPivot.add(tailBezel, tailLens);

    const plateBracket = makeMesh('vespa_plate_bracket', makeRoundedBox(0.165 * S, 0.115 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
    plateBracket.position.set(0, 0.47 * S, -0.955 * S);
    plateBracket.rotation.x = 0.22;
    chassisPivot.add(plateBracket);
    mountSurfaceDecal('vespa_plate_decal', plateBracket, matPlateDecal, [0.152 * S, 0.098 * S], {
        face: '-z', surfaceOffset: 0.0045, parent: plateBracket
    });

    // Rear engine swingarm + coil-over shock + rear mudflap bridging chassis to rear wheel
    const swingarm = makeMesh('vespa_rear_swingarm', bakeConvexEdgeHighlight(
        makeRoundedBox(0.095 * S, 0.11 * S, 0.44 * S, 0.025 * S, 2, 2.4)
    ), matEngine);
    swingarm.position.set(0.095 * S, L.rWheel + 0.01 * S, -0.46 * S);
    chassisPivot.add(swingarm);

    makeStrutBetween('vespa_rear_axle_shaft', [-0.11 * S, L.rWheel, L.rearAxleZ], [0.11 * S, L.rWheel, L.rearAxleZ], 0.026 * S, matEngine, { parent: chassisPivot });
    makeStrutBetween('vespa_rear_shock', [0.095 * S, L.rWheel + 0.04 * S, L.rearAxleZ + 0.05 * S], [0.08 * S, 0.58 * S, -0.56 * S], 0.018 * S, matChrome, { parent: chassisPivot });

    const wheelRPivot = markNamedPart(mountPivotAtLocal('wheel_r_pivot', chassisPivot, [0, L.rWheel, L.rearAxleZ], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_r', wheelRPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'r', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 3. Hinged Dual Leather Saddle (openAmount reveals under-seat bay) ----
    const seatLidPivot = markNamedPart(mountPivotAtLocal('seat_lid_pivot', chassisPivot, [0, L.seatHingeY, L.seatHingeZ], {
        role: 'seat_hinge', axes: ['x'], limitsDeg: { x: [-60, 0] }
    }));
    const seatLidOffset = makeOffsetGroup(seatLidPivot, 'seat_lid_offset', { rot: [-openAmount * 0.85, 0, 0] });

    const seatBase = makeMesh('vespa_seat_pan', makeRoundedBox(L.seatW * 0.94, 0.035 * S, L.seatLen * 0.94, 0.012 * S, 2, 2.4), matTrim);
    seatBase.position.set(0, 0.018 * S, -L.seatLen * 0.48);
    const seatFront = markNamedPart(makeMesh('vespa_seat_rider_pad', bakeConvexEdgeHighlight(
        makeRoundedBox(L.seatW, 0.095 * S, L.seatLen * 0.56, 0.036 * S, 2, 2.2)
    ), matSeat));
    seatFront.position.set(0, 0.068 * S, -L.seatLen * 0.29);
    const seatRear = makeMesh('vespa_seat_pillion_pad', bakeConvexEdgeHighlight(
        makeRoundedBox(L.seatW * 0.94, 0.105 * S, L.seatLen * 0.46, 0.036 * S, 2, 2.2)
    ), matSeat);
    seatRear.position.set(0, 0.088 * S, -L.seatLen * 0.72);
    const seatStrap = makeMesh('vespa_seat_grab_strap', makeRoundedBox(L.seatW + 0.014 * S, 0.022 * S, 0.044 * S, 0.008 * S, 1, 2.5), matSeatPipe);
    seatStrap.position.set(0, 0.118 * S, -L.seatLen * 0.52);
    seatLidOffset.add(seatBase, seatFront, seatRear, seatStrap);

    // Chrome passenger grab rail hugging rear of saddle
    const grabRailGeo = makeTaperedTube([
        [0.145 * S, 0.74 * S, -0.46 * S],
        [0.165 * S, 0.76 * S, -0.74 * S],
        [0, 0.77 * S, -0.82 * S],
        [-0.165 * S, 0.76 * S, -0.74 * S],
        [-0.145 * S, 0.74 * S, -0.46 * S]
    ], 0.012 * S, 16, 8);
    chassisPivot.add(makeMesh('vespa_passenger_grab_rail', grabRailGeo, matChrome));

    // Articulated side kickstand on left (+X)
    const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', chassisPivot, [L.floorHalfW * 0.68, L.floorY - 0.03 * S, -0.06 * S], {
        role: 'kickstand', axes: ['z'], limitsDeg: { z: [-45, 0] }
    }));
    const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [0, 0, -0.22] });
    makeStrutBetween('vespa_kickstand_leg', [0, 0, 0], [0.06 * S, -0.20 * S, -0.08 * S], 0.012 * S, matChrome, { parent: kickstandOffset });
    const kickFoot = makeMesh('vespa_kickstand_foot', makeRoundedBox(0.042 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.5), matTrim);
    kickFoot.position.set(0.065 * S, -0.20 * S, -0.082 * S);
    kickstandOffset.add(kickFoot);

    // ---- 4. Optional Folding Chrome Rear Luggage Rack + Vintage Leather Satchel ----
    if (hasRearRack) {
        const rackFrameGeo = makeTaperedTube([
            [0.13 * S, 0.74 * S, -0.76 * S],
            [0.14 * S, 0.75 * S, -1.06 * S],
            [-0.14 * S, 0.75 * S, -1.06 * S],
            [-0.13 * S, 0.74 * S, -0.76 * S]
        ], 0.011 * S, 14, 8);
        chassisPivot.add(markNamedPart(makeMesh('vespa_rear_rack_frame', rackFrameGeo, matChrome)));
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`rear_rack_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.12 * S, 0.62 * S, -0.84 * S], [sgn * 0.135 * S, 0.745 * S, -1.02 * S], 0.010 * S, matChrome, { parent: chassisPivot });
        }
        const satchel = markNamedPart(makeMesh('vespa_vintage_satchel', bakeConvexEdgeHighlight(
            makeRoundedBox(0.28 * S, 0.19 * S, 0.21 * S, 0.028 * S, 2, 2.3)
        ), matSeat));
        satchel.position.set(0, 0.855 * S, -0.94 * S);
        chassisPivot.add(satchel);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`satchel_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.202 * S, 0.222 * S, 0.006 * S, 1, 2.5), matSeatPipe);
            strap.position.set(sgn * 0.075 * S, 0.855 * S, -0.94 * S);
            const buckle = makeMesh(`satchel_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.4), matBrass);
            buckle.position.set(sgn * 0.075 * S, 0.84 * S, -1.052 * S);
            chassisPivot.add(strap, buckle);
        }
    }

    // ---- 5. Articulated Front Steering Assembly (Fork, Fender, Headset, Headlight, Mirrors, Front Wheel) ----
    const steerFPivot = markNamedPart(mountPivotAtLocal('steer_f_pivot', chassisPivot, [0, L.headtubeY, L.frontAxleZ], {
        role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-36, 36] }
    }));

    const localWheelY = L.rWheel - L.headtubeY;
    const headOffsetZ = L.headtubeZ - L.frontAxleZ;

    // Iconic single-sided Vespa trailing-link front fork + front shock on left (+X)
    makeStrutBetween('vespa_fork_column', [0, -0.02 * S, headOffsetZ], [0.075 * S, localWheelY + 0.28 * S, -0.02 * S], 0.026 * S, matEngine, { parent: steerFPivot });
    makeStrutBetween('vespa_fork_trailing_arm', [0.088 * S, localWheelY + 0.26 * S, -0.03 * S], [0.088 * S, localWheelY, 0], 0.022 * S, matEngine, { parent: steerFPivot });
    makeStrutBetween('vespa_front_shock', [0.095 * S, localWheelY + 0.24 * S, 0.02 * S], [0.095 * S, localWheelY + 0.03 * S, 0.05 * S], 0.018 * S, matChrome, { parent: steerFPivot });
    makeStrutBetween('vespa_front_axle_stub', [-0.072 * S, localWheelY, 0], [0.092 * S, localWheelY, 0], 0.022 * S, matEngine, { parent: steerFPivot });

    // Sculpted teardrop Vespa front mudguard (hugging front wheel with >= 0.038*S clearance)
    const fenderArcPts = [];
    for (let i = 0; i <= 8; i++) {
        const ang = -0.35 + (i / 8) * (Math.PI * 0.72);
        fenderArcPts.push([
            0,
            localWheelY + Math.sin(ang) * (L.rWheel + 0.042 * S),
            -Math.cos(ang) * (L.rWheel + 0.042 * S)
        ]);
    }
    const fenderGeo = makeLoftSurface(fenderArcPts, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.082 * S },
        { t: 0.45, profile: 'd_trim', scaleX: 0.052 * S, scaleY: 0.098 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.078 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    const frontFender = markNamedPart(makeMesh('vespa_front_fender', bakeConvexEdgeHighlight(fenderGeo), matBody));
    steerFPivot.add(frontFender);

    // Chrome crest fin atop the front fender
    const fenderCrest = makeMesh('vespa_fender_crest', makeRoundedBox(0.016 * S, 0.032 * S, 0.115 * S, 0.006 * S, 1, 2.4), matChrome);
    fenderCrest.position.set(0, localWheelY + L.rWheel + 0.082 * S, 0.05 * S);
    fenderCrest.rotation.x = 0.24;
    steerFPivot.add(fenderCrest);

    // Cast-aluminum Vespa handlebar headset nacelle
    const headsetNacelle = markNamedPart(makeMesh('vespa_headset_nacelle', bakeConvexEdgeHighlight(
        makeRoundedBox(0.32 * S, 0.135 * S, 0.21 * S, 0.046 * S, 2, 2.2)
    ), matBody));
    headsetNacelle.position.set(0, 0.02 * S, headOffsetZ);
    steerFPivot.add(headsetNacelle);

    // Iconic round chrome headlight housing + warm-white glowing lens
    const hlHousingGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.85, 0], [L.rHeadlight * 1.05, 0.032 * S],
        [L.rHeadlight * 1.05, 0.078 * S], [L.rHeadlight * 0.94, 0.086 * S], [0, 0.086 * S]
    ], 18);
    hlHousingGeo.rotateX(Math.PI * 0.5);
    const hlBezel = markNamedPart(makeMesh('vespa_headlight_bezel', hlHousingGeo, matChrome));
    hlBezel.position.set(0, 0.035 * S, headOffsetZ + 0.055 * S);
    steerFPivot.add(hlBezel);

    const hlLensGeo = makeLatheProfile([
        [0, 0], [L.rHeadlight * 0.90, 0], [L.rHeadlight * 0.86, 0.022 * S], [0, 0.034 * S]
    ], 16);
    hlLensGeo.rotateX(Math.PI * 0.5);
    const hlLens = makeMesh('vespa_headlight_lens', hlLensGeo, matHeadlight, false);
    hlLens.position.set(0, 0.035 * S, headOffsetZ + 0.125 * S);
    steerFPivot.add(hlLens);

    // Recessed circular speedometer bezel + 512px glowing circular dial
    const speedoBezel = makeMesh('vespa_speedo_bezel', makeLatheProfile([
        [0, 0], [L.rSpeedo * 1.08, 0], [L.rSpeedo * 1.08, 0.022 * S], [L.rSpeedo * 0.96, 0.026 * S], [0, 0.026 * S]
    ], 16), matChrome);
    speedoBezel.position.set(0, 0.078 * S, headOffsetZ - 0.015 * S);
    speedoBezel.rotation.x = -0.32;
    steerFPivot.add(speedoBezel);
    mountSurfaceDecal('vespa_speedo_dial', speedoBezel, matSpeedoDecal, [L.rSpeedo * 1.80, L.rSpeedo * 1.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: speedoBezel
    });

    // Left & right handlebar arms, ribbed rubber grips, chrome brake levers, and round stalk mirrors
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`handlebar_arm_${tag}`, [sgn * 0.13 * S, 0.025 * S, headOffsetZ], [sgn * 0.25 * S, 0.02 * S, headOffsetZ - 0.03 * S], 0.022 * S, matBody, { parent: steerFPivot });
        const gripGeo = makeLatheProfile([
            [0, 0], [L.rGrip * 1.15, 0], [L.rGrip, 0.012 * S], [L.rGrip, 0.115 * S], [L.rGrip * 1.08, 0.125 * S], [0, 0.125 * S]
        ], 12);
        gripGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const grip = makeMesh(`handlebar_grip_${tag}`, gripGeo, matTrim);
        grip.position.set(sgn * 0.24 * S, 0.02 * S, headOffsetZ - 0.032 * S);
        grip.rotation.y = sgn * 0.14;
        steerFPivot.add(grip);

        const lever = makeMesh(`brake_lever_${tag}`, makeRoundedBox(0.115 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5), matChrome);
        lever.position.set(sgn * 0.295 * S, 0.012 * S, headOffsetZ + 0.025 * S);
        lever.rotation.y = sgn * 0.24;
        steerFPivot.add(lever);

        // Classic round chrome Vespa stalk mirrors
        makeStrutBetween(`mirror_stalk_${tag}`, [sgn * 0.16 * S, 0.065 * S, headOffsetZ + 0.01 * S], [sgn * 0.26 * S, 0.21 * S, headOffsetZ - 0.01 * S], 0.007 * S, matChrome, { parent: steerFPivot });
        const mirrorBackGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0.004 * S], [0.058 * S, 0.018 * S], [0, 0.022 * S]
        ], 16);
        mirrorBackGeo.rotateX(Math.PI * 0.5);
        const mirrorHead = makeMesh(`mirror_head_${tag}`, mirrorBackGeo, matChrome);
        mirrorHead.position.set(sgn * 0.265 * S, 0.215 * S, headOffsetZ - 0.01 * S);
        mirrorHead.rotation.y = sgn * 0.18;
        steerFPivot.add(mirrorHead);
    }

    // Optional curved Italian flyscreen windshield mounted on chrome rods
    if (hasWindshield) {
        const wsShape = [
            [-0.22 * S, 0], [-0.25 * S, 0.18 * S], [-0.20 * S, 0.36 * S],
            [0, 0.40 * S],
            [0.20 * S, 0.36 * S], [0.25 * S, 0.18 * S], [0.22 * S, 0]
        ];
        const wsGeo = makeBeveledExtrude(wsShape, 0.012 * S, 0.004 * S, { cornerRadius: 0.035 * S, cornerSegments: 4 });
        const windshield = markNamedPart(makeMesh('vespa_windshield', wsGeo, matGlass, false));
        windshield.position.set(0, 0.095 * S, headOffsetZ + 0.075 * S);
        windshield.rotation.x = -0.22;
        steerFPivot.add(windshield);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`windshield_rod_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.13 * S, 0.05 * S, headOffsetZ + 0.04 * S], [sgn * 0.15 * S, 0.22 * S, headOffsetZ + 0.05 * S], 0.007 * S, matChrome, { parent: steerFPivot });
        }
    }

    // Front wheel nested cleanly inside steer_f_pivot
    const wheelFPivot = markNamedPart(mountPivotAtLocal('wheel_f_pivot', steerFPivot, [0, localWheelY, 0], {
        role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    buildVehicleWheel('wheel_f', wheelFPivot, {
        scale: S, wheelR: L.rWheel, tireW: L.tireW, side: 'l', spokeCount: 5
    }, { tire: matTire, rim: matRim, rotor: matRotor, caliper: matCaliper });

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0, L.seatTopY - 0.015 * S, -0.26 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('passenger_seat_1', chassisPivot, [0, L.seatTopY + 0.005 * S, -0.56 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addAutoCollider(chassisPivot, { name: 'col_vespa_body', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}