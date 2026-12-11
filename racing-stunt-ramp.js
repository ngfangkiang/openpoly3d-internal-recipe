// Asset: racing_stunt_ramp | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m Motorsport Stunt Launch Ramp with Concave Kicker Deck, Steel Truss Undercarriage & Gantry

export const meta = {
    id: 'racing_stunt_ramp',
    name: 'Apex Stunt Launch Ramp',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_launch_ramp', 'tiling_surface'],
    sceneTags: ['racing', 'stunt', 'ramp', 'track', 'motorsport', 'jump', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_gp', options: ['apex_gp', 'arcade_turbo', 'cyber_drift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.7, step: 0.3 },
        kerbCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasGantryAndTires: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Apex GP Launch', values: { colorway: 'apex_gp', accentColor: '', rampHeight: 2.1, kerbCount: 6, hasGantryAndTires: true, nightMode: false } },
        compact_min: { label: 'Low Open Kicker', values: { colorway: 'apex_gp', accentColor: '', rampHeight: 1.5, kerbCount: 4, hasGantryAndTires: false, nightMode: false } },
        grand_max: { label: 'Mega Stunt Arena', values: { colorway: 'arcade_turbo', accentColor: '', rampHeight: 2.7, kerbCount: 8, hasGantryAndTires: true, nightMode: false } },
        night_or_state: { label: 'Cyber Night Boost', values: { colorway: 'cyber_drift', accentColor: '#00E5FF', rampHeight: 2.1, kerbCount: 8, hasGantryAndTires: true, nightMode: true } },
        alt_silhouette: { label: 'Open Turbo Ramp', values: { colorway: 'arcade_turbo', accentColor: '#FF9E2C', rampHeight: 2.4, kerbCount: 6, hasGantryAndTires: false, nightMode: false } }
    },
    relatedAssets: ['racing_boost_straight', 'racing_pit_garage', 'racing_drift_hairpin', 'racing_gt_coupe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_gp', 'arcade_turbo', 'cyber_drift'], 'apex_gp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.5, 2.7, 2.1);
    const kerbCount = clampInt(options.kerbCount, 4, 8, 6);
    const hasGantryAndTires = options.hasGantryAndTires !== undefined ? Boolean(options.hasGantryAndTires) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, kerbCount, hasGantryAndTires, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apex_gp: {
            asphalt: '#2E333B', concrete: '#7A828E', deckSteel: '#454D59',
            kerbA: '#C93B4B', kerbB: '#FFF6E5', steel: '#B8C4D0',
            darkIron: '#3A414A', hazard: '#F2B705', tire: '#23272E', glow: '#FF9E2C'
        },
        arcade_turbo: {
            asphalt: '#323846', concrete: '#8B95A5', deckSteel: '#2F6FD6',
            kerbA: '#FF4F5E', kerbB: '#FFF6E5', steel: '#D0DCE8',
            darkIron: '#343C4A', hazard: '#FFD13B', tire: '#252A34', glow: '#FF9E2C'
        },
        cyber_drift: {
            asphalt: '#1C2029', concrete: '#39414E', deckSteel: '#262E3D',
            kerbA: '#FF3B6B', kerbB: '#2A3444', steel: '#8B9BB0',
            darkIron: '#202630', hazard: '#00E5FF', tire: '#181C22', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_gp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckH = 0.22;
    const rampStartZ = -2.2;
    const rampEndZ = 4.0;
    const rampLen = rampEndZ - rampStartZ;
    const rampRise = rampHeight - deckH;

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        trackW: 5.4,
        shoulderW: 1.3,
        deckH,
        shoulderH: deckH + 0.06,
        curbH: 0.16,
        rampStartZ,
        rampEndZ,
        rampLen,
        rampTopY: rampHeight,
        rampRise,
        rampSlabThick: 0.20,
        rampSlopeRad: Math.atan2(rampRise, rampLen),
        launchPitchRad: Math.atan2(rampRise * 1.32, rampLen),
        gantryZ: -2.55,
        gantryH: rampHeight + 2.25,
        kerbCount,
        hasGantryAndTires: hasGantryAndTires ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.35
    });

    const evalRampY = (z) => {
        const t = Math.max(0, Math.min(1, (z - L.rampStartZ) / L.rampLen));
        return L.deckH + L.rampRise * (0.68 * t + 0.32 * t * t);
    };
    const evalRampSlopeRad = (z) => {
        const t = Math.max(0, Math.min(1, (z - L.rampStartZ) / L.rampLen));
        const dydz = (L.rampRise / L.rampLen) * (0.68 + 0.64 * t);
        return Math.atan2(dydz, 1);
    };

    const matAsphalt = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
    });
    const matDeckSteel = makeMat('mat_ramp_deck_steel', 'primary_surface', {
        color: pal.deckSteel, roughness: 0.56, metalness: 0.18,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matKerbA = makeMat('mat_ramp_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.44, metalness: 0.04
    });
    const matKerbB = makeMat('mat_ramp_kerb_b', 'secondary_trim', {
        color: pal.kerbB, roughness: 0.46, metalness: 0.03
    });
    const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matHazard = makeMat('mat_ramp_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.42, metalness: 0.06
    });
    const matTire = makeMat('mat_ramp_tire', 'secondary_trim', {
        color: pal.tire, roughness: 0.85, metalness: 0.03,
        microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ramp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matBannerDecal = makeCanvasDecal('mat_ramp_gantry_banner', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        for (let i = -2; i < 14; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 0);
            ctx.lineTo(i * 44 + 22, 0);
            ctx.lineTo(i * 44 - 8, 36);
            ctx.lineTo(i * 44 - 30, 36);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(i * 44, h - 36);
            ctx.lineTo(i * 44 + 22, h - 36);
            ctx.lineTo(i * 44 - 8, h);
            ctx.lineTo(i * 44 - 30, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX LAUNCH', w * 0.5, h * 0.44, w - 48);
        ctx.fillStyle = pal.kerbA;
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('STUNT ZONE // FULL THROTTLE', w * 0.5, h * 0.70, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.36, metalness: 0.06,
        transparent: false, polygonOffset: true,
        dayEmissive: '#111620', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matSideBadge = makeCanvasDecal('mat_ramp_side_badge', (ctx, w, h) => {
        ctx.fillStyle = '#252B36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('01', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('JUMP', w * 0.5, h * 0.78, w - 36);
    }, {
        width: 256, height: 256, roughness: 0.42, metalness: 0.05,
        transparent: false, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_gp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.asphalt);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_deck_steel) matByName.mat_ramp_deck_steel.color.set(p.deckSteel);
        if (matByName.mat_ramp_kerb_a) matByName.mat_ramp_kerb_a.color.set(p.kerbA);
        if (matByName.mat_ramp_kerb_b) matByName.mat_ramp_kerb_b.color.set(p.kerbB);
        if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.darkIron);
        if (matByName.mat_ramp_hazard) matByName.mat_ramp_hazard.color.set(p.hazard);
        if (matByName.mat_ramp_tire) matByName.mat_ramp_tire.color.set(p.tire);
        if (matByName.mat_ramp_glow) {
            matByName.mat_ramp_glow.color.set(g);
            setDayEmissive(matByName.mat_ramp_glow, g, 0.28);
            setNightEmissive(matByName.mat_ramp_glow, g, 1.55);
        }
        if (matByName.mat_ramp_gantry_banner) {
            setNightEmissive(matByName.mat_ramp_gantry_banner, g, 0.55);
        }
    });

    // 1. Base Asphalt Foundation & Flush Modular Shoulders (z strictly [-4.0, +4.0])
    const baseDeck = markNamedPart(makeMesh(
        'track_asphalt_base',
        makeRoundedBox(L.trackW, L.deckH, L.snap, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] }),
        matAsphalt
    ));
    baseDeck.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(baseDeck);

    const shoulderGeo = makeRoundedBox(L.shoulderW, L.shoulderH, L.snap, 0.020, { segments: 1, smoothness: L.smoothness, flatAxes: ['z'] });
    const drainGeo = makeRecessedPanel(0.42, 0.055, 0.62, 0.045, 0.038, 0.008, { upAxis: '+y' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulder = markNamedPart(makeMesh(`track_shoulder_${tag}`, shoulderGeo, matConcrete));
        shoulder.position.set(sgn * (L.trackW * 0.5 + L.shoulderW * 0.5), L.shoulderH * 0.5, 0);
        animGroup.add(shoulder);

        const drain = markNamedPart(makeMesh(`approach_drain_${tag}`, drainGeo, matDarkIron));
        drain.position.set(sgn * (L.trackW * 0.5 - 0.36), L.deckH - 0.016, -3.18);
        animGroup.add(drain);
    }
    shoulderGeo.dispose();
    drainGeo.dispose();

    // Raised solid approach lane markings (>= 0.016m thick, no polygonOffset)
    const approachDashGeo = makeRoundedBox(0.16, 0.018, 0.72, 0.004, 1, 2.5);
    for (let i = 0; i < 2; i++) {
        const dash = makeMesh(`approach_center_dash_${i + 1}`, approachDashGeo, matKerbB);
        dash.position.set(0, L.deckH + 0.009, -3.55 + i * 0.96);
        animGroup.add(dash);
    }
    approachDashGeo.dispose();

    // 2. Concave Curved Launch Ramp Deck (Primary Hero Silhouette)
    const deckPts = [];
    const curveSteps = 10;
    const zMaxBevelSafe = L.rampEndZ - 0.016;
    for (let i = 0; i <= curveSteps; i++) {
        const z = L.rampStartZ + (i / curveSteps) * (zMaxBevelSafe - L.rampStartZ);
        deckPts.push([z, evalRampY(z)]);
    }
    for (let i = curveSteps; i >= 0; i--) {
        const z = L.rampStartZ + (i / curveSteps) * (zMaxBevelSafe - L.rampStartZ);
        const yBot = Math.max(L.deckH - 0.03, evalRampY(z) - L.rampSlabThick);
        deckPts.push([z, yBot]);
    }
    const rampDeckW = L.trackW - 0.44;
    const rampDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, rampDeckW, 0.014, {
        axis: 'x', cornerRadius: 0.012, bevelSegments: 2
    }));
    const rampDeck = markNamedPart(makeMesh('stunt_ramp_deck', rampDeckGeo, matDeckSteel));
    rampDeck.position.set(0, 0, 0);
    animGroup.add(rampDeck);

    // Sculpted Steel Side Stringer Girders (Left & Right)
    const stringerPts = [];
    for (let i = 0; i <= curveSteps; i++) {
        const z = L.rampStartZ + (i / curveSteps) * (zMaxBevelSafe - L.rampStartZ);
        stringerPts.push([z, evalRampY(z) + 0.11]);
    }
    stringerPts.push([zMaxBevelSafe, L.deckH + 0.02]);
    stringerPts.push([L.rampStartZ + 0.18, L.deckH + 0.02]);
    const stringerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stringerPts, 0.20, 0.014, {
        axis: 'x', cornerRadius: 0.015, bevelSegments: 2
    }));
    const sideBadgeHostGeo = makeRoundedBox(0.05, 0.72, 0.72, 0.010, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.trackW * 0.5 - 0.12);
        const girder = markNamedPart(makeMesh(`ramp_side_girder_${tag}`, stringerGeo, matKerbA));
        girder.position.set(sx, 0, 0);
        animGroup.add(girder);

        const badgePlate = makeMesh(`ramp_side_badge_plate_${tag}`, sideBadgeHostGeo, matDarkIron);
        badgePlate.position.set(sx + sgn * 0.115, L.deckH + Math.min(0.62, L.rampRise * 0.36), 2.35);
        animGroup.add(badgePlate);
        mountSurfaceDecal(`ramp_side_badge_${tag}`, badgePlate, matSideBadge, [0.64, 0.64], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045
        });

        // Glowing launch edge guide strip along top of each stringer
        const stripZ0 = L.rampStartZ + 0.45;
        const stripZ1 = zMaxBevelSafe - 0.18;
        const stripSteps = 4;
        for (let k = 0; k < stripSteps; k++) {
            const za = stripZ0 + (k / stripSteps) * (stripZ1 - stripZ0);
            const zb = stripZ0 + ((k + 0.74) / stripSteps) * (stripZ1 - stripZ0);
            const zm = (za + zb) * 0.5;
            const segLen = Math.hypot(zb - za, evalRampY(zb) - evalRampY(za));
            const strip = makeMesh(
                `ramp_edge_led_${tag}_${k + 1}`,
                makeRoundedBox(0.055, 0.032, segLen, 0.008, 1, 2.4),
                matGlow, false
            );
            strip.position.set(sx, evalRampY(zm) + 0.122, zm);
            strip.rotation.x = -evalRampSlopeRad(zm);
            animGroup.add(strip);
        }
    }
    stringerGeo.dispose();
    sideBadgeHostGeo.dispose();

    // Launch Lip Steel Apron & Hazard Trim Bar
    const lipTrim = markNamedPart(makeMesh(
        'ramp_launch_lip_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(rampDeckW + 0.08, 0.045, 0.24, 0.010, 1, 2.4)),
        matHazard
    ));
    lipTrim.position.set(0, L.rampTopY + 0.012, zMaxBevelSafe - 0.12);
    lipTrim.rotation.x = -L.launchPitchRad;
    animGroup.add(lipTrim);

    // Raised Solid Boost Chevrons Along Curved Launch Surface
    const chevArmLen = 1.05;
    const chevArmGeo = makeRoundedBox(chevArmLen, 0.022, 0.18, 0.005, 1, 2.4);
    const chevZList = [-0.85, 0.45, 1.75, 3.05];
    for (let i = 0; i < chevZList.length; i++) {
        const cz = chevZList[i];
        const cy = evalRampY(cz) + 0.011;
        const slope = evalRampSlopeRad(cz);
        const chevMat = i % 2 === 0 ? matHazard : matGlow;
        const holder = new THREE.Group();
        holder.name = `ramp_chevron_grp_${i + 1}`;
        holder.position.set(0, cy, cz);
        holder.rotation.x = -slope;
        for (const sgn of [-1, 1]) {
            const arm = makeMesh(`ramp_chevron_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, chevArmGeo, chevMat, false);
            arm.position.set(sgn * 0.41, 0, -0.18);
            arm.rotation.y = sgn * 0.56;
            holder.add(arm);
        }
        animGroup.add(holder);
    }
    chevArmGeo.dispose();

    // 3. Industrial Steel Truss Undercarriage & Rear Service Detail (Back-3/4 Polish)
    const colZRows = [1.35, 3.55];
    const colXList = [-2.05, -0.72, 0.72, 2.05];
    const footGeo = makeRoundedBox(0.30, 0.06, 0.30, 0.010, 1, 2.4);

    for (let rz = 0; rz < colZRows.length; rz++) {
        const cz = colZRows[rz];
        const underY = evalRampY(cz) - L.rampSlabThick + 0.04;
        const colH = Math.max(0.28, underY - (L.deckH - 0.02));

        for (let cx = 0; cx < colXList.length; cx++) {
            const x = colXList[cx];
            const col = makeMesh(
                `truss_col_r${rz + 1}_c${cx + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.16, colH, 0.16, 0.012, 1, 2.4)),
                matSteel
            );
            col.position.set(x, L.deckH - 0.02 + colH * 0.5, cz);
            animGroup.add(col);

            const foot = makeMesh(`truss_foot_r${rz + 1}_c${cx + 1}`, footGeo, matDarkIron);
            foot.position.set(x, L.deckH + 0.025, cz);
            animGroup.add(foot);
        }

        // Horizontal cross-beam tying the row together under the deck
        const topBeam = markNamedPart(makeMesh(
            `truss_crossbeam_r${rz + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(4.32, 0.14, 0.14, 0.012, 1, 2.4)),
            matDarkIron
        ));
        topBeam.position.set(0, underY - 0.08, cz);
        animGroup.add(topBeam);

        // Diagonal X-bracing across the rear bay (and mid bay when tall enough)
        if (colH > 0.72) {
            const yLow = L.deckH + 0.12;
            const yHigh = underY - 0.14;
            for (let b = 0; b < colXList.length - 1; b++) {
                const xa = colXList[b];
                const xb = colXList[b + 1];
                makeStrutBetween(`truss_brace_a_r${rz + 1}_${b + 1}`, [xa, yLow, cz], [xb, yHigh, cz], 0.036, matSteel, {
                    embed: 0.03, radialSeg: 6, parent: animGroup
                });
                makeStrutBetween(`truss_brace_b_r${rz + 1}_${b + 1}`, [xb, yLow, cz], [xa, yHigh, cz], 0.036, matSteel, {
                    embed: 0.03, radialSeg: 6, parent: animGroup
                });
            }
        }
    }
    footGeo.dispose();

    // Longitudinal Z-struts connecting mid row to rear row
    const midUnderY = evalRampY(colZRows[0]) - L.rampSlabThick;
    const rearUnderY = evalRampY(colZRows[1]) - L.rampSlabThick;
    for (const x of [-2.05, 2.05]) {
        const tag = x > 0 ? 'l' : 'r';
        makeStrutBetween(`truss_long_brace_${tag}`, [x, L.deckH + 0.14, colZRows[0]], [x, rearUnderY - 0.16, colZRows[1]], 0.042, matDarkIron, {
            embed: 0.03, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween(`truss_mid_tie_${tag}`, [x, Math.max(L.deckH + 0.18, midUnderY - 0.12), colZRows[0]], [x, L.deckH + 0.14, colZRows[1]], 0.038, matSteel, {
            embed: 0.03, radialSeg: 6, parent: animGroup
        });
    }

    // Hero Asymmetry (Back-3/4): Rear-Right Power Control Box + Rear-Left Service Ladder
    const powerBox = markNamedPart(makeMesh(
        'rear_power_cabinet',
        makeRecessedPanel(0.54, 0.62, 0.24, 0.04, 0.05, 0.010, { face: '-z' }),
        matDarkIron
    ));
    powerBox.position.set(-1.38, L.deckH + 0.42, colZRows[1] + 0.14);
    animGroup.add(powerBox);

    const statusLed = makeMesh('rear_power_led', makeRoundedBox(0.16, 0.045, 0.04, 0.008, 1, 2.2), matGlow, false);
    statusLed.position.set(-1.38, L.deckH + 0.64, colZRows[1] + 0.25);
    animGroup.add(statusLed);

    const ladderTopY = Math.max(L.deckH + 0.85, rearUnderY - 0.05);
    const ladderX = 1.38;
    const ladderZ = colZRows[1] + 0.15;
    for (const dx of [-0.18, 0.18]) {
        makeStrutBetween(`rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`, [ladderX + dx, L.deckH, ladderZ], [ladderX + dx, ladderTopY, ladderZ], 0.022, matHazard, {
            embed: 0.02, radialSeg: 6, parent: animGroup
        });
    }
    const rungCount = Math.max(3, Math.floor((ladderTopY - L.deckH) / 0.34));
    for (let r = 0; r < rungCount; r++) {
        const ry = L.deckH + 0.22 + r * ((ladderTopY - L.deckH - 0.34) / Math.max(1, rungCount - 1));
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [ladderX - 0.18, ry, ladderZ], [ladderX + 0.18, ry, ladderZ], 0.016, matSteel, {
            embed: 0.02, radialSeg: 6, parent: animGroup
        });
    }

    // 4. Alternating Chamfered Apex Kerb Blocks (kerbCount structure knob)
    const kerbSpanZ = L.snap - 0.32;
    const kerbLen = (kerbSpanZ / L.kerbCount) * 0.90;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.curbH, kerbLen, 0.022, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kx = sgn * (L.trackW * 0.5 + 0.18);
        for (let i = 0; i < L.kerbCount; i++) {
            const kz = -kerbSpanZ * 0.5 + (i + 0.5) * (kerbSpanZ / L.kerbCount);
            const kMat = i % 2 === 0 ? matKerbA : matKerbB;
            const kerb = makeMesh(`apex_kerb_${tag}_${i + 1}`, kerbGeo, kMat);
            kerb.position.set(kx, L.shoulderH + L.curbH * 0.5 - 0.015, kz);
            animGroup.add(kerb);
        }
    }
    kerbGeo.dispose();

    // 5. Optional Overhead Launch Gantry & Lean Tire-Barrier Stacks (hasGantryAndTires knob)
    if (hasGantryAndTires) {
        const towerX = L.trackW * 0.5 + 0.72;
        const towerH = L.gantryH - L.shoulderH;
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, towerH, 0.36, 0.024, 1, 2.4));
        const plinthGeo = makeRoundedBox(0.56, 0.24, 0.62, 0.022, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const plinth = makeMesh(`gantry_plinth_${tag}`, plinthGeo, matDarkIron);
            plinth.position.set(sgn * towerX, L.shoulderH + 0.10, L.gantryZ);
            animGroup.add(plinth);

            const tower = markNamedPart(makeMesh(`gantry_tower_${tag}`, towerGeo, matSteel));
            tower.position.set(sgn * towerX, L.shoulderH + towerH * 0.5 + 0.02, L.gantryZ);
            animGroup.add(tower);

            makeStrutBetween(
                `gantry_gusset_${tag}`,
                [sgn * (towerX - 0.08), L.gantryH - 0.85, L.gantryZ],
                [sgn * (towerX - 0.92), L.gantryH - 0.08, L.gantryZ],
                0.048, matKerbA, { embed: 0.03, radialSeg: 6, parent: animGroup }
            );
        }
        towerGeo.dispose();
        plinthGeo.dispose();

        const spanW = towerX * 2 + 0.36;
        const gantryBeam = markNamedPart(makeMesh(
            'gantry_cross_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.36, 0.38, 0.024, 1, 2.4)),
            matDarkIron
        ));
        gantryBeam.position.set(0, L.gantryH + 0.12, L.gantryZ);
        animGroup.add(gantryBeam);

        // Dual-faced Signboard Housing (Front + Rear decals for 4-view polish)
        const signHousing = markNamedPart(makeMesh(
            'gantry_sign_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(3.40, 1.10, 0.22, 0.026, 1, 2.4)),
            matDarkIron
        ));
        signHousing.position.set(0, L.gantryH + 0.18, L.gantryZ);
        animGroup.add(signHousing);

        mountSurfaceDecal('gantry_banner_front', signHousing, matBannerDecal, [3.12, 0.92], {
            face: '-z', surfaceOffset: 0.0045
        });
        mountSurfaceDecal('gantry_banner_back', signHousing, matBannerDecal, [3.12, 0.92], {
            face: '+z', surfaceOffset: 0.0045
        });

        // Twin Gantry Launch Beacons
        const beaconBodyGeo = makeRoundedBox(0.32, 0.32, 0.28, 0.024, 1, 2.4);
        const beaconLensGeo = makeRoundedBox(0.22, 0.22, 0.06, 0.012, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 2.15;
            const body = makeMesh(`gantry_beacon_body_${tag}`, beaconBodyGeo, matSteel);
            body.position.set(bx, L.gantryH + 0.18, L.gantryZ);
            animGroup.add(body);

            const lensF = makeMesh(`gantry_beacon_lens_f_${tag}`, beaconLensGeo, matGlow, false);
            lensF.position.set(bx, L.gantryH + 0.18, L.gantryZ - 0.145);
            animGroup.add(lensF);

            const lensB = makeMesh(`gantry_beacon_lens_b_${tag}`, beaconLensGeo, matGlow, false);
            lensB.position.set(bx, L.gantryH + 0.18, L.gantryZ + 0.145);
            animGroup.add(lensB);
        }
        beaconBodyGeo.dispose();
        beaconLensGeo.dispose();

        // Lean Low-Poly Tire-Barrier Stacks along Outer Shoulders (radialSeg: 7, tubularSeg: 10)
        const rTireMajor = 0.27;
        const rTireTube = 0.11;
        const tireGeo = new THREE.TorusGeometry(rTireMajor, rTireTube, 7, 10);
        tireGeo.rotateX(Math.PI * 0.5);
        const tireStackZ = [0.20, 1.45, 2.70];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tx = sgn * (L.trackW * 0.5 + 0.80);
            for (let s = 0; s < tireStackZ.length; s++) {
                const tz = tireStackZ[s];
                for (let tier = 0; tier < 2; tier++) {
                    const tMat = tier === 1 && s % 2 === 0 ? matKerbA : matTire;
                    const tire = makeMesh(`tire_barrier_${tag}_${s + 1}_${tier + 1}`, tireGeo, tMat);
                    tire.position.set(tx, L.shoulderH + rTireTube - 0.015 + tier * (rTireTube * 1.88), tz);
                    animGroup.add(tire);
                }
            }
        }
        tireGeo.dispose();
    }

    // 6. Standard Modular Road Ports & Analytical OBB Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.rampTopY, L.halfSnap], [-L.launchPitchRad, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.deckH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_base_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.trackW * 0.5 + L.shoulderW, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    const slopeLen = Math.hypot(L.rampLen, L.rampRise);
    addCollider({
        name: 'col_ramp_slope', type: 'box', parentNode: animGroup,
        center: [0, L.deckH + L.rampRise * 0.45, (L.rampStartZ + L.rampEndZ) * 0.5],
        rot: [-L.rampSlopeRad, 0, 0],
        halfExtents: [L.trackW * 0.5, L.rampSlabThick * 0.65, slopeLen * 0.5],
        layer: 'terrain'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_shoulder_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * (L.trackW * 0.5 + L.shoulderW * 0.5), L.shoulderH * 0.5 + 0.18, 0],
            halfExtents: [L.shoulderW * 0.5, L.shoulderH * 0.5 + 0.18, L.halfSnap],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}