// Asset: guitar_tube_amplifier | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized vintage guitar tube amplifier (half-stack / combo) with glowing vacuum tubes and outward-hinged rear service door.

export const meta = {
    id: 'guitar_tube_amplifier',
    name: 'Guitar Tube Amplifier',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['music_amplifier', 'openable_service_door', 'surface_placement', 'glowing_tubes'],
    sceneTags: ['amplifier', 'guitar', 'tube_amp', 'music_stage', 'speaker', 'retro_audio', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'british_ebony', options: ['british_ebony', 'vintage_tweed', 'oxblood_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.86, step: 0.04 },
        hasTopHead: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'British Half-Stack',
            values: { colorway: 'british_ebony', accentColor: '', widthSpan: 0.72, hasTopHead: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tweed Combo',
            values: { colorway: 'vintage_tweed', accentColor: '', widthSpan: 0.58, hasTopHead: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Stage Stack Open',
            values: { colorway: 'oxblood_cream', accentColor: '', widthSpan: 0.86, hasTopHead: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Warm Tubes On Stage',
            values: { colorway: 'british_ebony', accentColor: '#FF9E2C', widthSpan: 0.76, hasTopHead: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Oxblood Studio Combo',
            values: { colorway: 'oxblood_cream', accentColor: '#00E5FF', widthSpan: 0.72, hasTopHead: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['electric_guitar_stand', 'stage_monitor_wedge', 'pedalboard_fx_rig', 'vintage_vocal_mic_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['british_ebony', 'vintage_tweed', 'oxblood_cream'], 'british_ebony');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.58, 0.86, 0.72);
    const hasTopHead = options.hasTopHead !== undefined ? Boolean(options.hasTopHead) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasTopHead, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        british_ebony: {
            tolex: '#24272D', grille: '#3B3732', piping: '#E6D6B8',
            brass: '#D4A24C', chassis: '#2D323B', wood: '#7C5332',
            knob: '#1D2026', glow: '#FF8A24'
        },
        vintage_tweed: {
            tolex: '#C8A366', grille: '#5C3B24', piping: '#FFF2D6',
            brass: '#C9963E', chassis: '#3C352E', wood: '#8B5E34',
            knob: '#3B2314', glow: '#FF9E2C'
        },
        oxblood_cream: {
            tolex: '#6B242B', grille: '#DDD0B8', piping: '#D4A24C',
            brass: '#D8AB56', chassis: '#2C2629', wood: '#6E4528',
            knob: '#EFE5D1', glow: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.british_ebony;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabWVal = widthSpan * S;
    const cabHVal = 0.55 * S;
    const cabDVal = 0.32 * S;
    const footHVal = 0.034 * S;
    const cabY0Val = footHVal - 0.005 * S;
    const cabTopYVal = cabY0Val + cabHVal;
    const headFootHVal = 0.022 * S;
    const headHVal = 0.24 * S;
    const headWVal = cabWVal * 0.90;
    const headDVal = cabDVal * 0.84;
    const headY0Val = cabTopYVal + headFootHVal - 0.004 * S;
    const topSurfaceYVal = hasTopHead ? (headY0Val + headHVal) : cabTopYVal;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        footH: footHVal,
        rFootBot: 0.022 * S,
        rFootTop: 0.028 * S,
        cabW: cabWVal,
        cabH: cabHVal,
        cabD: cabDVal,
        cabY0: cabY0Val,
        cabCenterY: cabY0Val + cabHVal * 0.5,
        cabTopY: cabTopYVal,
        cabWall: 0.042 * S,
        cabBaffleThick: 0.064 * S,
        bezelW: cabWVal - 0.028 * S,
        bezelH: cabHVal - 0.028 * S,
        bezelD: 0.036 * S,
        bezelBorder: 0.026 * S,
        headFootH: headFootHVal,
        headW: headWVal,
        headH: headHVal,
        headD: headDVal,
        headY0: headY0Val,
        headCenterY: headY0Val + headHVal * 0.5,
        topSurfaceY: topSurfaceYVal,
        doorW: cabWVal - 0.088 * S,
        doorH: cabHVal - 0.088 * S,
        doorD: 0.018 * S,
        rTubePower: 0.016 * S,
        rTubePre: 0.011 * S,
        rKnob: 0.016 * S,
        rSpeaker: Math.min(cabWVal * 0.20, cabHVal * 0.30),
        openAngleRad: openAmount * 1.72,
        pedalW: 0.145 * S,
        pedalH: 0.038 * S,
        pedalD: 0.105 * S
    });

    const matTolex = makeMat('mat_amp_tolex', 'primary_surface', {
        color: pal.tolex, roughness: 0.74, metalness: 0.03,
        microKind: 'leather', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGrille = makeMat('mat_amp_grille', 'cloth_accent', {
        color: pal.grille, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket'
    });
    const matPiping = makeMat('mat_amp_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.44, metalness: 0.06
    });
    const matBrass = makeMat('mat_amp_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matChrome = makeMat('mat_amp_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matChassis = makeMat('mat_amp_chassis', 'metal_hardware', {
        color: pal.chassis, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_amp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matRubber = makeMat('mat_amp_rubber', 'secondary_trim', {
        color: '#22252A', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matKnob = makeMat('mat_amp_knob', 'secondary_trim', {
        color: pal.knob, roughness: 0.34, metalness: 0.05
    });
    const matGlass = makeMat('mat_amp_tube_glass', 'glass_clear', {
        color: '#DCECF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matTubeGlow = makeMat('mat_amp_tube_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const grilleDecalMat = makeCanvasDecal('mat_amp_grille_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.grille;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,245,225,0.16)';
        ctx.lineWidth = 3;
        for (let x = 0; x < w; x += 14) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(18,14,10,0.28)';
        ctx.lineWidth = 3;
        for (let y = 0; y < h; y += 14) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        const spkCenters = [w * 0.29, w * 0.71];
        const cy = h * 0.54;
        const rOuter = Math.min(w * 0.19, h * 0.33);
        for (const cx of spkCenters) {
            const grad = ctx.createRadialGradient(cx, cy, rOuter * 0.18, cx, cy, rOuter);
            grad.addColorStop(0, 'rgba(10,10,12,0.52)');
            grad.addColorStop(0.68, 'rgba(14,14,16,0.38)');
            grad.addColorStop(1, 'rgba(14,14,16,0.0)');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(cx, cy, rOuter, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(255,245,225,0.10)';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(cx, cy, rOuter * 0.30, 0, Math.PI * 2); ctx.stroke();
        }
    }, { width: 512, height: 384, roughness: 0.88, metalness: 0.02, transparent: false });

    const badgeDecalMat = makeCanvasDecal('mat_amp_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D1E22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFF5E0';
        ctx.font = 'bold italic 68px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VALVE-50', w * 0.5, h * 0.53, w - 56);
    }, { width: 512, height: 144, roughness: 0.26, metalness: 0.38, transparent: false });

    const panelDecalMat = makeCanvasDecal('mat_amp_panel_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.brass;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#241D14';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        const labels = ['IN', 'GAIN', 'BASS', 'MID', 'TREB', 'REV', 'VOL', 'PWR'];
        ctx.fillStyle = '#1B1610';
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        for (let i = 0; i < labels.length; i++) {
            const x = w * (0.08 + i * (0.84 / (labels.length - 1)));
            ctx.fillText(labels[i], x, 14, 58);
        }
        ctx.fillStyle = '#2A2118';
        ctx.font = 'bold 16px sans-serif';
        ctx.textBaseline = 'bottom';
        ctx.fillText('ALL-TUBE CLASS A/B AMPLIFIER', w * 0.5, h - 10, w - 40);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    const rearPlateDecalMat = makeCanvasDecal('mat_amp_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B1D22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5E8C8';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION: HOT TUBES', w * 0.5, 42, w - 36);
        ctx.fillStyle = '#C8D2DC';
        ctx.font = '20px monospace';
        ctx.fillText('IMPEDANCE: 8 / 16 OHM', w * 0.5, 82, w - 36);
        ctx.fillText('2x EL34 · 2x 12AX7 · 50W', w * 0.5, 114, w - 36);
    }, { width: 384, height: 144, roughness: 0.34, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.british_ebony;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_amp_tolex) matByName.mat_amp_tolex.color.set(p.tolex);
        if (matByName.mat_amp_grille) matByName.mat_amp_grille.color.set(p.grille);
        if (matByName.mat_amp_piping) matByName.mat_amp_piping.color.set(p.piping);
        if (matByName.mat_amp_brass) matByName.mat_amp_brass.color.set(p.brass);
        if (matByName.mat_amp_chassis) matByName.mat_amp_chassis.color.set(p.chassis);
        if (matByName.mat_amp_wood) matByName.mat_amp_wood.color.set(p.wood);
        if (matByName.mat_amp_knob) matByName.mat_amp_knob.color.set(p.knob);
        if (matByName.mat_amp_tube_glow) {
            matByName.mat_amp_tube_glow.color.set(g);
            setDayEmissive(matByName.mat_amp_tube_glow, g, 0.32);
            setNightEmissive(matByName.mat_amp_tube_glow, g, 1.65);
        }
    });

    // ---- Helper-free local builders inside buildAsset ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFootBot, 0], [L.rFootBot * 1.08, L.footH * 0.35],
        [L.rFootTop, L.footH], [0, L.footH]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`amp_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.cabW * 0.5 - 0.062 * S), 0, sz * (L.cabD * 0.5 - 0.056 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Main Speaker Cabinet Shell (true hollow rear service bay facing -Z)
    const cabBody = markNamedPart(makeMesh(
        'amp_cabinet_body',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.cabWall, L.cabD - L.cabBaffleThick, 0.012 * S, { upAxis: '-z' }),
        matTolex
    ));
    cabBody.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabBody);

    // Front Raised Bezel & Speaker Grille Assembly
    const frontBezel = markNamedPart(makeMesh(
        'amp_front_bezel',
        makeRecessedPanel(L.bezelW, L.bezelH, L.bezelD, L.bezelBorder, L.bezelD - 0.012 * S, 0.008 * S, { upAxis: '+z' }),
        matTolex
    ));
    frontBezel.position.set(0, L.cabCenterY, L.cabD * 0.5 + 0.006 * S);
    animGroup.add(frontBezel);

    const grilleW = L.bezelW - L.bezelBorder * 2.02;
    const grilleH = L.bezelH - L.bezelBorder * 2.02;
    const grillePanel = markNamedPart(makeMesh(
        'amp_speaker_grille',
        makeRoundedBox(grilleW, grilleH, 0.012 * S, 0.003 * S, 1, 2.5),
        matGrille
    ));
    grillePanel.position.set(0, L.cabCenterY, L.cabD * 0.5 + 0.010 * S);
    animGroup.add(grillePanel);
    mountSurfaceDecal('amp_grille_weave_decal', grillePanel, grilleDecalMat, [grilleW * 0.98, grilleH * 0.98], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Gold/Cream Perimeter Piping Frame around front bezel
    const pipW = L.bezelW - L.bezelBorder * 1.1;
    const pipH = L.bezelH - L.bezelBorder * 1.1;
    const pipZ = L.cabD * 0.5 + L.bezelD * 0.5 + 0.008 * S;
    const pipingLoop = makeMesh(
        'amp_front_piping',
        makeTaperedTube([
            [-pipW * 0.5, L.cabCenterY + pipH * 0.5, pipZ],
            [pipW * 0.5, L.cabCenterY + pipH * 0.5, pipZ],
            [pipW * 0.5, L.cabCenterY - pipH * 0.5, pipZ],
            [-pipW * 0.5, L.cabCenterY - pipH * 0.5, pipZ]
        ], 0.0055 * S, 24, 6, { closed: true, profile: 'round' }),
        matPiping
    );
    animGroup.add(pipingLoop);

    // Vintage Script Emblem Badge on upper front grille
    const badgeW = Math.min(0.21 * S, grilleW * 0.42);
    const badgeH = 0.056 * S;
    const badgePlaque = markNamedPart(makeMesh(
        'amp_brand_badge',
        bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.012 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    const badgeY = hasTopHead ? (L.cabCenterY + grilleH * 0.34) : (L.cabCenterY + grilleH * 0.14);
    badgePlaque.position.set(0, badgeY, L.cabD * 0.5 + 0.019 * S);
    animGroup.add(badgePlaque);
    mountSurfaceDecal('amp_brand_badge_decal', badgePlaque, badgeDecalMat, [badgeW * 0.92, badgeH * 0.88], {
        face: '+z', surfaceOffset: 0.0045
    });

    // 8 Chunky Metal Corner Protectors + 1.5x Rivets on Cabinet
    const capSize = 0.048 * S;
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSize, capSize, capSize, 0.010 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 6, 5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`;
                const cx = sx * (L.cabW * 0.5 - capSize * 0.38);
                const cy = L.cabCenterY + sy * (L.cabH * 0.5 - capSize * 0.38);
                const cz = sz * (L.cabD * 0.5 - capSize * 0.38);
                const cap = makeMesh(`amp_cab_corner_${tag}`, capGeo, matBrass);
                cap.position.set(cx, cy, cz);
                animGroup.add(cap);
                const riv = makeMesh(`amp_cab_rivet_${tag}`, rivetGeo, matChrome, false);
                riv.position.set(cx + sx * (capSize * 0.48), cy, cz);
                animGroup.add(riv);
            }
        }
    }
    capGeo.dispose();

    // Recessed Side Metal Carry Handles on Cabinet (+/- X)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideDish = makeMesh(
            `amp_side_handle_dish_${tag}`,
            makeRecessedPanel(0.024 * S, 0.11 * S, 0.13 * S, 0.016 * S, 0.016 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matChassis
        );
        sideDish.position.set(sgn * (L.cabW * 0.5 + 0.004 * S), L.cabCenterY + 0.03 * S, 0);
        animGroup.add(sideDish);
        makeStrutBetween(
            `amp_side_handle_bar_${tag}`,
            [sgn * (L.cabW * 0.5 + 0.008 * S), L.cabCenterY + 0.03 * S, -0.044 * S],
            [sgn * (L.cabW * 0.5 + 0.008 * S), L.cabCenterY + 0.03 * S, 0.044 * S],
            0.008 * S, matChrome, { parent: animGroup }
        );
    }

    // Internal Speaker Baskets & Magnets inside the Hollow Rear Cavity
    const spkGeo = makeLatheProfile([
        [0, 0], [L.rSpeaker * 0.42, 0], [L.rSpeaker * 0.44, 0.042 * S],
        [L.rSpeaker * 0.30, 0.046 * S], [L.rSpeaker * 0.88, 0.115 * S],
        [L.rSpeaker * 0.96, 0.122 * S], [0, 0.122 * S]
    ], 14);
    const innerBaffleZ = L.cabD * 0.5 - L.cabBaffleThick + 0.005 * S;
    const spkOffsetsX = widthSpan >= 0.66 ? [-L.cabW * 0.21, L.cabW * 0.21] : [0];
    const spkY = hasTopHead ? L.cabCenterY : (L.cabCenterY - 0.06 * S);
    for (const [idx, sx] of spkOffsetsX.entries()) {
        const spk = markNamedPart(makeMesh(`amp_speaker_driver_${idx + 1}`, spkGeo, matChassis));
        spk.rotation.x = Math.PI * 0.5;
        spk.position.set(sx, spkY, innerBaffleZ - 0.118 * S);
        animGroup.add(spk);
    }
    spkGeo.dispose();

    // Shared Vacuum Tube Geometries (EL34 Power Tube + 12AX7 Preamp Tube)
    const powerGlassGeo = makeLatheProfile([
        [0, 0], [L.rTubePower * 0.92, 0], [L.rTubePower, 0.012 * S],
        [L.rTubePower, 0.078 * S], [L.rTubePower * 0.68, 0.092 * S], [0, 0.096 * S]
    ], 12);
    const powerCoreGeo = makeLatheProfile([
        [0, 0.014 * S], [L.rTubePower * 0.44, 0.014 * S],
        [L.rTubePower * 0.44, 0.068 * S], [0, 0.072 * S]
    ], 10);
    const preGlassGeo = makeLatheProfile([
        [0, 0], [L.rTubePre * 0.90, 0], [L.rTubePre, 0.010 * S],
        [L.rTubePre, 0.052 * S], [L.rTubePre * 0.62, 0.064 * S], [0, 0.068 * S]
    ], 10);
    const preCoreGeo = makeLatheProfile([
        [0, 0.010 * S], [L.rTubePre * 0.44, 0.010 * S],
        [L.rTubePre * 0.44, 0.044 * S], [0, 0.048 * S]
    ], 8);
    const tubeBaseGeo = makeLatheProfile([
        [0, 0], [L.rTubePower * 1.12, 0], [L.rTubePower * 1.08, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const knobGeo = makeLatheProfile([
        [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 0.92, 0.008 * S],
        [L.rKnob * 0.78, 0.022 * S], [0, 0.024 * S]
    ], 10);
    const jewelGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.010 * S, 0.012 * S], [0.005 * S, 0.020 * S], [0, 0.022 * S]
    ], 8);

    // ---- Hinged Rear Service Door (swings OUTWARD toward -Z around -X hinge via +Y rotation) ----
    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_r_pivot',
        animGroup,
        [-L.doorW * 0.5, L.cabCenterY, -L.cabD * 0.5 - 0.004 * S],
        {
            role: 'service_door', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_r_offset', { rot: [0, L.openAngleRad, 0] });

    const doorPanel = markNamedPart(makeMesh(
        'amp_rear_door_panel',
        makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.006 * S, 2, 2.5),
        matTolex
    ));
    doorPanel.position.set(L.doorW * 0.5, 0, -L.doorD * 0.5);
    doorOff.add(doorPanel);

    // Ventilation louver slats on upper rear door
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(
            `amp_rear_louver_${i + 1}`,
            makeRoundedBox(L.doorW * 0.68, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5),
            matChassis
        );
        slat.position.set(L.doorW * 0.5, L.doorH * 0.28 - i * 0.026 * S, -L.doorD - 0.002 * S);
        doorOff.add(slat);
    }

    // Rear Spec Plate Decal on lower rear door
    const specPlateW = L.doorW * 0.56;
    const specPlateH = 0.088 * S;
    const specPlate = makeMesh(
        'amp_rear_spec_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(specPlateW, specPlateH, 0.008 * S, 0.002 * S, 1, 2.5)),
        matChassis
    );
    specPlate.position.set(L.doorW * 0.5, -L.doorH * 0.22, -L.doorD - 0.002 * S);
    doorOff.add(specPlate);
    mountSurfaceDecal('amp_rear_spec_decal', specPlate, rearPlateDecalMat, [specPlateW * 0.94, specPlateH * 0.90], {
        face: '-z', surfaceOffset: 0.0045
    });

    // Rear Door Brass Hinges & Pull Latch
    for (const sy of [-0.30, 0.30]) {
        const hinge = makeMesh(`amp_rear_hinge_${sy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.022 * S, 0.044 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        hinge.position.set(0.008 * S, L.doorH * sy, -L.doorD * 0.5);
        doorOff.add(hinge);
    }
    const doorLatch = makeMesh('amp_rear_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matChrome);
    doorLatch.position.set(L.doorW - 0.028 * S, 0, -L.doorD - 0.008 * S);
    doorOff.add(doorLatch);

    // ---- Top Tube Head (Half-Stack Mode) OR Integrated Combo Control Chassis ----
    let headBodyMesh = null;
    if (hasTopHead) {
        // 4 Rubber Feet under Amp Head
        const hFootGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, L.headFootH], [0, L.headFootH]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const hf = makeMesh(`amp_head_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hFootGeo, matRubber);
                hf.position.set(sx * (L.headW * 0.5 - 0.055 * S), L.cabTopY - 0.003 * S, sz * (L.headD * 0.5 - 0.048 * S));
                animGroup.add(hf);
            }
        }
        hFootGeo.dispose();

        // Main Tube Head Housing (recessed front bay for tube window + control fascia)
        headBodyMesh = markNamedPart(makeMesh(
            'amp_head_body',
            makeRecessedPanel(L.headW, L.headH, L.headD, 0.028 * S, 0.072 * S, 0.012 * S, { upAxis: '+z' }),
            matTolex
        ));
        headBodyMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(headBodyMesh);

        // Head Corner Protectors (top 4 corners)
        const hCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.038 * S, 0.038 * S, 0.008 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const hc = makeMesh(`amp_head_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'r'}`, hCapGeo, matBrass);
                hc.position.set(sx * (L.headW * 0.5 - 0.014 * S), L.headY0 + L.headH - 0.014 * S, sz * (L.headD * 0.5 - 0.014 * S));
                animGroup.add(hc);
            }
        }
        hCapGeo.dispose();

        // Internal Tube Deck & 4 Glowing Vacuum Tubes inside Front Tube Window
        const deckY = L.headY0 + 0.095 * S;
        const tubeZ = L.headD * 0.5 - 0.044 * S;
        const tubeDeck = makeMesh('amp_head_tube_deck', makeRoundedBox(L.headW - 0.062 * S, 0.016 * S, 0.074 * S, 0.004 * S, 1, 2.5), matChassis);
        tubeDeck.position.set(0, deckY, tubeZ);
        animGroup.add(tubeDeck);

        const tubeSpecs = [
            { x: -L.headW * 0.28, isPower: true },
            { x: -L.headW * 0.11, isPower: true },
            { x: L.headW * 0.10, isPower: false },
            { x: L.headW * 0.25, isPower: false }
        ];
        for (const [idx, ts] of tubeSpecs.entries()) {
            const base = makeMesh(`amp_tube_socket_${idx + 1}`, tubeBaseGeo, matChrome);
            base.position.set(ts.x, deckY + 0.006 * S, tubeZ);
            const core = markNamedPart(makeMesh(`amp_tube_filament_${idx + 1}`, ts.isPower ? powerCoreGeo : preCoreGeo, matTubeGlow, false));
            core.position.set(ts.x, deckY + 0.018 * S, tubeZ);
            const glass = makeMesh(`amp_tube_glass_${idx + 1}`, ts.isPower ? powerGlassGeo : preGlassGeo, matGlass, false);
            glass.position.set(ts.x, deckY + 0.018 * S, tubeZ);
            animGroup.add(base, core, glass);
        }

        // Protective Chrome Tube Cage Bars across the Front Window
        const cageHalfW = L.headW * 0.5 - 0.026 * S;
        for (let i = 0; i < 3; i++) {
            const by = deckY + 0.032 * S + i * 0.032 * S;
            makeStrutBetween(
                `amp_tube_cage_bar_${i + 1}`,
                [-cageHalfW, by, L.headD * 0.5 - 0.008 * S],
                [cageHalfW, by, L.headD * 0.5 - 0.008 * S],
                0.0042 * S, matChrome, { parent: animGroup }
            );
        }

        // Brushed-Brass Front Control Panel Fascia (lower half of head)
        const ctrlW = L.headW - 0.062 * S;
        const ctrlH = 0.072 * S;
        const ctrlY = L.headY0 + 0.056 * S;
        const ctrlZ = L.headD * 0.5 - 0.016 * S;
        const ctrlPlate = markNamedPart(makeMesh(
            'amp_control_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        ctrlPlate.position.set(0, ctrlY, ctrlZ);
        animGroup.add(ctrlPlate);
        mountSurfaceDecal('amp_control_legend_decal', ctrlPlate, panelDecalMat, [ctrlW * 0.96, ctrlH * 0.90], {
            face: '+z', surfaceOffset: 0.0045
        });

        // 6 Rotary Knobs + Input Jack + Toggle Switches + Glowing Jewel Pilot Lamp
        const ctrlFrontZ = ctrlZ + 0.007 * S;
        for (let i = 0; i < 6; i++) {
            const kx = -ctrlW * 0.28 + i * (ctrlW * 0.56 / 5);
            const knob = makeMesh(`amp_rotary_knob_${i + 1}`, knobGeo, matKnob);
            knob.rotation.x = Math.PI * 0.5;
            knob.position.set(kx, ctrlY - 0.004 * S, ctrlFrontZ);
            const cap = makeMesh(`amp_knob_cap_${i + 1}`, new THREE.CylinderGeometry(L.rKnob * 0.52, L.rKnob * 0.52, 0.004 * S, 8), matBrass, false);
            cap.rotation.x = Math.PI * 0.5;
            cap.position.set(kx, ctrlY - 0.004 * S, ctrlFrontZ + 0.023 * S);
            animGroup.add(knob, cap);
        }
        const jackRing = makeMesh('amp_input_jack', new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.012 * S, 8), matChrome);
        jackRing.rotation.x = Math.PI * 0.5;
        jackRing.position.set(-ctrlW * 0.41, ctrlY - 0.004 * S, ctrlFrontZ + 0.004 * S);
        const toggleSw = makeMesh('amp_power_toggle', new THREE.CylinderGeometry(0.004 * S, 0.005 * S, 0.022 * S, 6), matChrome);
        toggleSw.rotation.x = Math.PI * 0.38;
        toggleSw.position.set(ctrlW * 0.36, ctrlY - 0.004 * S, ctrlFrontZ + 0.009 * S);
        const pilotJewel = markNamedPart(makeMesh('amp_pilot_jewel', jewelGeo, matTubeGlow, false));
        pilotJewel.rotation.x = Math.PI * 0.5;
        pilotJewel.position.set(ctrlW * 0.43, ctrlY - 0.004 * S, ctrlFrontZ + 0.001 * S);
        animGroup.add(jackRing, toggleSw, pilotJewel);

        // Rear of Head: Transformer Vent Panel + Speaker Interconnect Cable to Cabinet
        const headRearVent = makeMesh(
            'amp_head_rear_vent',
            makeRecessedPanel(L.headW * 0.78, L.headH * 0.62, 0.020 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }),
            matChassis
        );
        headRearVent.position.set(0, L.headCenterY, -L.headD * 0.5 - 0.004 * S);
        animGroup.add(headRearVent);

        const linkCable = makeMesh(
            'amp_speaker_link_cable',
            makeTaperedTube([
                [L.headW * 0.24, L.headY0 + 0.055 * S, -L.headD * 0.5 - 0.006 * S],
                [L.headW * 0.28, L.headY0 + 0.02 * S, -L.headD * 0.5 - 0.052 * S],
                [L.cabW * 0.26, L.cabTopY - 0.04 * S, -L.cabD * 0.5 - 0.046 * S],
                [L.cabW * 0.24, L.cabTopY - 0.036 * S, -L.cabD * 0.5 + 0.004 * S]
            ], 0.0065 * S, 16, 6, { profile: 'round' }),
            matRubber
        );
        animGroup.add(linkCable);
    } else {
        // Combo Mode: Integrated Front-Upper Brass Control Fascia + Internal Rear Glowing Tubes
        const ctrlW = grilleW * 0.96;
        const ctrlH = 0.072 * S;
        const ctrlY = L.cabY0 + L.cabH - L.cabWall - ctrlH * 0.55;
        const ctrlZ = L.cabD * 0.5 + 0.018 * S;
        const ctrlPlate = markNamedPart(makeMesh(
            'amp_combo_control_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(ctrlW, ctrlH, 0.016 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        ctrlPlate.position.set(0, ctrlY, ctrlZ);
        animGroup.add(ctrlPlate);
        mountSurfaceDecal('amp_combo_legend_decal', ctrlPlate, panelDecalMat, [ctrlW * 0.96, ctrlH * 0.88], {
            face: '+z', surfaceOffset: 0.0045
        });

        const ctrlFrontZ = ctrlZ + 0.008 * S;
        for (let i = 0; i < 5; i++) {
            const kx = -ctrlW * 0.24 + i * (ctrlW * 0.48 / 4);
            const knob = makeMesh(`amp_combo_knob_${i + 1}`, knobGeo, matKnob);
            knob.rotation.x = Math.PI * 0.5;
            knob.position.set(kx, ctrlY - 0.003 * S, ctrlFrontZ);
            animGroup.add(knob);
        }
        const pilotJewel = markNamedPart(makeMesh('amp_combo_pilot_jewel', jewelGeo, matTubeGlow, false));
        pilotJewel.rotation.x = Math.PI * 0.5;
        pilotJewel.position.set(ctrlW * 0.41, ctrlY - 0.003 * S, ctrlFrontZ + 0.001 * S);
        animGroup.add(pilotJewel);

        // Internal Rear Shelf with 3 Glowing Tubes + Power Transformer (visible when door opens!)
        const shelfY = L.cabY0 + L.cabH - 0.165 * S;
        const shelf = makeMesh('amp_combo_tube_shelf', makeRoundedBox(L.doorW * 0.90, 0.016 * S, 0.12 * S, 0.004 * S, 1, 2.5), matWood);
        shelf.position.set(0, shelfY, -L.cabD * 0.12);
        const txBlock = makeMesh('amp_combo_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.075 * S, 0.078 * S, 0.006 * S, 1, 2.5)), matChassis);
        txBlock.position.set(-L.doorW * 0.28, shelfY + 0.044 * S, -L.cabD * 0.12);
        animGroup.add(shelf, txBlock);

        for (let i = 0; i < 3; i++) {
            const tx = -0.02 * S + i * 0.068 * S;
            const isP = i < 2;
            const core = makeMesh(`amp_combo_tube_core_${i + 1}`, isP ? powerCoreGeo : preCoreGeo, matTubeGlow, false);
            core.position.set(tx, shelfY + 0.010 * S, -L.cabD * 0.12);
            const glass = makeMesh(`amp_combo_tube_glass_${i + 1}`, isP ? powerGlassGeo : preGlassGeo, matGlass, false);
            glass.position.set(tx, shelfY + 0.010 * S, -L.cabD * 0.12);
            animGroup.add(core, glass);
        }
    }

    powerGlassGeo.dispose(); powerCoreGeo.dispose();
    preGlassGeo.dispose(); preCoreGeo.dispose();
    tubeBaseGeo.dispose(); knobGeo.dispose(); jewelGeo.dispose(); rivetGeo.dispose();

    // Top Leather Carry Handle on Top Surface (Head or Combo)
    const handleSpan = 0.21 * S;
    const handleY = L.topSurfaceY;
    const handleStrap = markNamedPart(makeMesh(
        'amp_top_carry_handle',
        makeTaperedTube([
            [-handleSpan * 0.5, handleY - 0.002 * S, 0],
            [-handleSpan * 0.34, handleY + 0.036 * S, 0],
            [0, handleY + 0.044 * S, 0],
            [handleSpan * 0.34, handleY + 0.036 * S, 0],
            [handleSpan * 0.5, handleY - 0.002 * S, 0]
        ], 0.013 * S, 18, 6, { profile: 'strap', widthHint: [0, 0, 1] }),
        matRubber
    ));
    animGroup.add(handleStrap);
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`amp_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.036 * S, 0.005 * S, 1, 2.5)), matChrome);
        bracket.position.set(sx * handleSpan * 0.52, handleY + 0.007 * S, 0);
        animGroup.add(bracket);
    }

    // Asymmetric Stage Accent: 2-Button Channel Footswitch Pedal + Braided Floor Cable
    const pedalX = L.cabW * 0.5 + L.pedalW * 0.5 + 0.075 * S;
    const pedalZ = 0.075 * S;
    const pedalBody = markNamedPart(makeMesh(
        'amp_footswitch_pedal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalD, 0.008 * S, 2, 2.5, 0.90)),
        matChassis
    ));
    pedalBody.position.set(pedalX, L.pedalH * 0.5, pedalZ);
    pedalBody.rotation.y = -0.22;
    animGroup.add(pedalBody);

    for (const sgn of [-1, 1]) {
        const sw = makeMesh(`amp_footswitch_btn_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 8), matChrome);
        sw.position.set(sgn * 0.036 * S, L.pedalH * 0.5 + 0.008 * S, 0.010 * S);
        pedalBody.add(sw);
    }
    const pedalLed = makeMesh('amp_footswitch_led', new THREE.SphereGeometry(0.006 * S, 6, 5), matTubeGlow, false);
    pedalLed.position.set(0, L.pedalH * 0.5 + 0.003 * S, -0.022 * S);
    pedalBody.add(pedalLed);

    const floorCable = makeMesh(
        'amp_footswitch_cable',
        makeTaperedTube([
            [pedalX - 0.02 * S, 0.014 * S, pedalZ - L.pedalD * 0.45],
            [pedalX - 0.01 * S, 0.007 * S, -L.cabD * 0.30],
            [L.cabW * 0.5 + 0.03 * S, 0.010 * S, -L.cabD * 0.42],
            [L.cabW * 0.5 - 0.005 * S, L.cabY0 + 0.065 * S, -L.cabD * 0.36]
        ], 0.0055 * S, 18, 6, { profile: 'round' }),
        matRubber
    );
    animGroup.add(floorCable);

    // ---- Standard Hardware Interface Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.cabY0 + 0.05 * S, -L.cabD * 0.14], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(cabBody, { name: 'col_amp_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (headBodyMesh) {
        addAutoCollider(headBodyMesh, { name: 'col_amp_head', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    addAutoCollider(doorPanel, { name: 'col_amp_rear_door', type: 'box', parentNode: doorOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}