// Asset: erlenmeyer_flask | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Persona: clinical_lab_pro
// Conical borosilicate Erlenmeyer flask with reagent liquid, magnetic stirrer base, and glass vapor stopper.

export const meta = {
    id: 'erlenmeyer_flask',
    name: 'Erlenmeyer Flask',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'science_edu', 'chemistry_vessel'],
    sceneTags: ['science', 'chemistry', 'lab', 'flask', 'erlenmeyer', 'education', 'clinical_lab_pro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_reagent', options: ['cobalt_reagent', 'emerald_acid', 'amber_titration'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillLevel: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.80, step: 0.05 },
        hasStirrerBase: { type: 'boolean', group: 'structure', default: true },
        hasStopper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cobalt Reagent Lab', values: { colorway: 'cobalt_reagent', accentColor: '', fillLevel: 0.55, hasStirrerBase: true, hasStopper: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Bench Flask', values: { colorway: 'emerald_acid', accentColor: '', fillLevel: 0.30, hasStirrerBase: false, hasStopper: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Titration Rig', values: { colorway: 'amber_titration', accentColor: '', fillLevel: 0.75, hasStirrerBase: true, hasStopper: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Luminescence', values: { colorway: 'cobalt_reagent', accentColor: '#00E5FF', fillLevel: 0.60, hasStirrerBase: true, hasStopper: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Stirrer Boiling', values: { colorway: 'emerald_acid', accentColor: '#3FB950', fillLevel: 0.45, hasStirrerBase: true, hasStopper: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['graduated_beaker', 'test_tube_rack', 'bunsen_burner', 'compound_microscope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_reagent', 'emerald_acid', 'amber_titration'], 'cobalt_reagent');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillLevel = clamp(options.fillLevel, 0.25, 0.80, 0.55);
    const hasStirrerBase = options.hasStirrerBase !== undefined ? Boolean(options.hasStirrerBase) : true;
    const hasStopper = options.hasStopper !== undefined ? Boolean(options.hasStopper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fillLevel, hasStirrerBase, hasStopper, nightMode, scale: S });

    const PALETTES = {
        cobalt_reagent: { chassis: '#EEF3F7', metal: '#B8C4D0', liquid: '#2678D8', glow: '#00E5FF', rubber: '#2C323B', label: 'CuSO4 0.5M' },
        emerald_acid: { chassis: '#ECF4F1', metal: '#AEBCC8', liquid: '#2B9E62', glow: '#3FB950', rubber: '#283236', label: 'NiCl2 0.2M' },
        amber_titration: { chassis: '#F5EFE6', metal: '#D4A24C', liquid: '#D97B24', glow: '#FF9E2C', rubber: '#332C28', label: 'FeCl3 0.1M' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_reagent;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const stirrerW = 0.78 * S;
    const stirrerH = 0.17 * S;
    const stirrerD = 0.74 * S;
    const plateH = 0.028 * S;
    const footH = 0.022 * S;
    const flaskBaseY = hasStirrerBase ? (footH + stirrerH + plateH - 0.010 * S) : 0;
    const flaskH = 0.82 * S;
    const shoulderY = 0.55 * S;
    const liquidBotY = 0.024 * S;
    const liquidTopY = liquidBotY + (shoulderY - 0.09 * S) * fillLevel;
    const topAnchorY = flaskBaseY + flaskH + (hasStopper ? 0.24 * S : 0.10 * S);

    const L = strictLayout({
        S,
        stirrerW,
        stirrerH,
        stirrerD,
        plateH,
        footH,
        flaskBaseY,
        flaskH,
        rBase: 0.30 * S,
        rNeck: 0.105 * S,
        rLip: 0.134 * S,
        coneBotY: 0.062 * S,
        shoulderY,
        liquidBotY,
        liquidTopY,
        topAnchorY
    });

    const evalFlaskRadius = (y) => {
        if (y <= 0.001) return L.rBase * 0.82;
        if (y < L.coneBotY) {
            const t = y / L.coneBotY;
            return L.rBase * (0.82 + 0.18 * Math.sin(t * Math.PI * 0.5));
        }
        if (y < L.shoulderY) {
            const t = (y - L.coneBotY) / (L.shoulderY - L.coneBotY);
            const blend = t * t * (3 - 2 * t);
            return L.rBase * (1 - t) + L.rNeck * t + 0.014 * S * Math.sin(blend * Math.PI);
        }
        if (y < L.flaskH - 0.045 * S) {
            return L.rNeck;
        }
        const t = Math.min(1, (y - (L.flaskH - 0.045 * S)) / (0.045 * S));
        return L.rNeck + (L.rLip - L.rNeck) * (t * t);
    };

    const matEnamel = makeMat('mat_lab_enamel', 'primary_surface', {
        color: pal.chassis, roughness: 0.40, metalness: 0.04, hdrClearcoat: 0.48
    });
    const matCeramic = makeMat('mat_lab_ceramic', 'stone_mineral', {
        color: '#E6ECF2', roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matRubber = makeMat('mat_lab_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_lab_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: '#D4F0FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
        hdrClearcoat: 0.92, hdrClearcoatRoughness: 0.06, renderOrder: 6
    });
    const matLiquid = makeMat('mat_lab_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.12, metalness: 0.06, hdrClearcoat: 0.85,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.32 : 0.10,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });
    const matPtfe = makeMat('mat_lab_ptfe', 'cloth_accent', {
        color: '#F5F8FB', roughness: 0.36, metalness: 0.02
    });
    const matGlow = makeMat('mat_lab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_reagent;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.chassis);
        if (matByName.mat_lab_metal) matByName.mat_lab_metal.color.set(p.metal);
        if (matByName.mat_lab_rubber) matByName.mat_lab_rubber.color.set(p.rubber);
        if (matByName.mat_lab_liquid) {
            matByName.mat_lab_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_lab_liquid, p.liquid, 0.10);
            setNightEmissive(matByName.mat_lab_liquid, g, 0.32);
        }
        if (matByName.mat_lab_glow) {
            matByName.mat_lab_glow.color.set(g);
            setDayEmissive(matByName.mat_lab_glow, g, 0.35);
            setNightEmissive(matByName.mat_lab_glow, g, 1.45);
        }
    });

    const segRadial = lodSeg(32, 18);

    // 1. Optional Clinical Magnetic Stirrer & Hotplate Pedestal
    if (hasStirrerBase) {
        const chassisY = L.footH + L.stirrerH * 0.5;
        const stirrerChassis = markNamedPart(makeMesh(
            'stirrer_chassis',
            makeRoundedBox(L.stirrerW, L.stirrerH, L.stirrerD, 0.036 * S, 3, roleProfile.smoothness, 0.96),
            matEnamel
        ));
        stirrerChassis.position.set(0, chassisY, 0);
        animGroup.add(stirrerChassis);

        const footGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.062 * S, 0.010 * S], [0.052 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
        ], lodSeg(14, 10));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stirrer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * L.stirrerW * 0.37, 0, sz * L.stirrerD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plateY = L.footH + L.stirrerH - 0.008 * S;
        const plateGeo = makeLatheProfile([
            [0, 0], [0.345 * S, 0], [0.352 * S, 0.010 * S], [0.342 * S, L.plateH], [0.320 * S, L.plateH + 0.004 * S], [0, L.plateH + 0.004 * S]
        ], segRadial);
        const topPlate = markNamedPart(makeMesh('stirrer_top_plate', plateGeo, matCeramic));
        topPlate.position.set(0, plateY, 0);
        animGroup.add(topPlate);

        const plateRingGeo = new THREE.TorusGeometry(0.322 * S, 0.012 * S, 8, segRadial);
        const plateRing = makeMesh('stirrer_plate_bezel', plateRingGeo, matMetal);
        plateRing.rotation.x = Math.PI * 0.5;
        plateRing.position.set(0, plateY + L.plateH * 0.65, 0);
        animGroup.add(plateRing);
        plateRingGeo.dispose();

        const consoleBezel = markNamedPart(makeMesh(
            'stirrer_console_bezel',
            makeRoundedBox(0.34 * S, 0.105 * S, 0.044 * S, 0.012 * S, 2, 2.55),
            matRubber
        ));
        mountOnBounds(consoleBezel, stirrerChassis, '+z', 0.012 * S, [0, -0.006 * S, 0], animGroup);

        const matScreen = makeCanvasDecal('mat_stirrer_oled', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D141D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#E8F6FF';
            ctx2d.font = 'bold 54px monospace';
            ctx2d.fillText('450 RPM', 28, 86, 250);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 46px monospace';
            ctx2d.fillText('37.5 C', 310, 86, 174);
            ctx2d.fillStyle = '#7E97B0';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText(pal.label, 28, 146, 240);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(306, 126, 168, 20);
        }, {
            width: 512, height: 192, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('stirrer_console_screen', consoleBezel, matScreen, [0.29 * S, 0.078 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledStrip = makeMesh('stirrer_led_strip', makeRoundedBox(0.18 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.2), matGlow, false);
        mountOnBounds(ledStrip, stirrerChassis, '+z', 0.005 * S, [0, 0.056 * S, 0], animGroup);

        const dialBaseGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.038 * S, 0.018 * S], [0, 0.018 * S]
        ], lodSeg(16, 10));
        const dialKnobGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.028 * S, 0.034 * S], [0.022 * S, 0.040 * S], [0, 0.040 * S]
        ], lodSeg(16, 10));
        for (const [idx, sx] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const dialBase = makeMesh(`stirrer_dial_base_${tag}`, dialBaseGeo, matMetal);
            dialBase.rotation.x = Math.PI * 0.5;
            dialBase.position.set(sx * 0.275 * S, chassisY - 0.006 * S, L.stirrerD * 0.5 - 0.008 * S);
            const dialKnob = makeMesh(`stirrer_dial_knob_${tag}`, dialKnobGeo, matRubber);
            dialKnob.rotation.x = Math.PI * 0.5;
            dialKnob.position.set(sx * 0.275 * S, chassisY - 0.006 * S, L.stirrerD * 0.5 + 0.006 * S);
            const dialTick = makeMesh(`stirrer_dial_tick_${tag}`, makeRoundedBox(0.008 * S, 0.020 * S, 0.010 * S, 0.002 * S, 2, 2.2), matGlow, false);
            dialTick.position.set(sx * 0.275 * S, chassisY + 0.010 * S, L.stirrerD * 0.5 + 0.044 * S);
            animGroup.add(dialBase, dialKnob, dialTick);
        }
        dialBaseGeo.dispose();
        dialKnobGeo.dispose();

        const rearVent = makeMesh(
            'stirrer_rear_vent',
            makeRecessedPanel(0.36 * S, 0.085 * S, 0.038 * S, 0.018 * S, 0.022 * S, 0.006 * S),
            matRubber
        );
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(-0.08 * S, chassisY, -L.stirrerD * 0.5 + 0.010 * S);
        const powerPort = makeMesh(
            'stirrer_power_port',
            makeRecessedPanel(0.11 * S, 0.070 * S, 0.034 * S, 0.014 * S, 0.018 * S, 0.005 * S),
            matMetal
        );
        powerPort.rotation.y = Math.PI;
        powerPort.position.set(0.22 * S, chassisY, -L.stirrerD * 0.5 + 0.010 * S);
        animGroup.add(rearVent, powerPort);

        for (const sx of [-1, 1]) {
            const sideTrim = makeMesh(
                `stirrer_side_trim_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.024 * S, 0.042 * S, 0.44 * S, 0.008 * S, 2, 2.4),
                matRubber
            );
            sideTrim.position.set(sx * (L.stirrerW * 0.5 - 0.004 * S), chassisY - 0.01 * S, 0);
            animGroup.add(sideTrim);
        }
    }

    // 2. Primary Conical Borosilicate Glass Flask & Base Foot Ring
    const glassPairs = [[0, 0]];
    const profileSteps = 18;
    for (let i = 0; i <= profileSteps; i++) {
        const y = (i / profileSteps) * L.flaskH;
        glassPairs.push([evalFlaskRadius(y), y]);
    }
    glassPairs.push([L.rLip * 0.78, L.flaskH]);
    glassPairs.push([0, L.flaskH - 0.014 * S]);

    const flaskGlass = markNamedPart(makeMesh(
        'flask_glass_shell',
        makeLatheProfile(glassPairs, segRadial),
        matGlass,
        false
    ));
    flaskGlass.position.set(0, L.flaskBaseY, 0);
    animGroup.add(flaskGlass);

    const footRingGeo = new THREE.TorusGeometry(L.rBase * 0.82, 0.014 * S, 8, segRadial);
    const footRing = makeMesh('flask_glass_foot_ring', footRingGeo, matCeramic);
    footRing.rotation.x = Math.PI * 0.5;
    footRing.position.set(0, L.flaskBaseY + 0.012 * S, 0);
    animGroup.add(footRing);
    footRingGeo.dispose();

    const rimBeadGeo = new THREE.TorusGeometry(L.rLip - 0.006 * S, 0.015 * S, 10, segRadial);
    const rimBead = makeMesh('flask_rim_bead', rimBeadGeo, matMetal);
    rimBead.rotation.x = Math.PI * 0.5;
    rimBead.position.set(0, L.flaskBaseY + L.flaskH - 0.006 * S, 0);
    animGroup.add(rimBead);
    rimBeadGeo.dispose();

    // 3. Reagent Liquid Volume & Concave Meniscus
    const liquidPairs = [[0, L.liquidBotY]];
    const liqSteps = 10;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liquidBotY + (i / liqSteps) * (L.liquidTopY - L.liquidBotY);
        const rLiq = Math.max(0.02 * S, evalFlaskRadius(y) - 0.018 * S);
        liquidPairs.push([rLiq, y]);
    }
    const rMeniscus = Math.max(0.02 * S, evalFlaskRadius(L.liquidTopY) - 0.018 * S);
    liquidPairs.push([rMeniscus * 0.72, L.liquidTopY - 0.008 * S]);
    liquidPairs.push([0, L.liquidTopY - 0.011 * S]);

    const liquidBody = markNamedPart(makeMesh(
        'flask_liquid_body',
        makeLatheProfile(liquidPairs, segRadial),
        matLiquid
    ));
    liquidBody.position.set(0, L.flaskBaseY, 0);
    animGroup.add(liquidBody);

    const meniscusRingGeo = new THREE.TorusGeometry(rMeniscus - 0.006 * S, 0.010 * S, 8, segRadial);
    const meniscusRing = makeMesh('flask_liquid_meniscus', meniscusRingGeo, matGlow, false);
    meniscusRing.rotation.x = Math.PI * 0.5;
    meniscusRing.position.set(0, L.flaskBaseY + L.liquidTopY - 0.004 * S, 0);
    animGroup.add(meniscusRing);
    meniscusRingGeo.dispose();

    // 4. Spinning Magnetic Stir Bar & Effervescent Reaction Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flaskBaseY + L.liquidBotY + 0.022 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const stirBar = markNamedPart(makeMesh(
        'flask_stir_bar',
        makeRoundedBox(0.14 * S, 0.036 * S, 0.036 * S, 0.016 * S, 3, 2.2),
        matPtfe
    ));
    const stirRingGeo = new THREE.TorusGeometry(0.021 * S, 0.005 * S, 8, 16);
    const stirRing = makeMesh('flask_stir_bar_ring', stirRingGeo, matMetal);
    stirRing.rotation.y = Math.PI * 0.5;
    corePivot.add(stirBar, stirRing);
    stirRingGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(1, 10, 8);
    const meniscusLocalY = L.liquidTopY - L.liquidBotY - 0.022 * S;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + rand() * 0.5;
        const isVapor = i >= 4;
        const rBub = (isVapor ? (0.014 + rand() * 0.008) : (0.016 + rand() * 0.010)) * S;
        const radFrac = isVapor ? (0.18 + rand() * 0.25) : (0.30 + rand() * 0.42);
        const yBub = isVapor
            ? (meniscusLocalY + (0.04 + (i - 4) * 0.055) * S)
            : (meniscusLocalY - 0.006 * S + (rand() - 0.5) * 0.010 * S);
        const bub = makeMesh(`flask_bubble_${i + 1}`, bubbleGeo, isVapor ? matGlow : matPtfe, false);
        bub.scale.set(rBub, rBub, rBub);
        bub.position.set(Math.cos(ang) * rMeniscus * radFrac, yBub, Math.sin(ang) * rMeniscus * radFrac);
        if (isVapor) bub.userData.allowFloat = true;
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // 5. Neck Silicone Grip Collar, Clamp Rings & Asymmetric Thumb Screw
    const collarY = L.flaskBaseY + L.shoulderY + 0.045 * S;
    const collarH = 0.115 * S;
    const collarGeo = makeLatheProfile([
        [L.rNeck - 0.008 * S, 0], [L.rNeck + 0.024 * S, 0.008 * S],
        [L.rNeck + 0.026 * S, collarH - 0.008 * S], [L.rNeck - 0.008 * S, collarH]
    ], segRadial);
    const neckCollar = markNamedPart(makeMesh('flask_neck_collar', collarGeo, matRubber));
    neckCollar.position.set(0, collarY, 0);
    animGroup.add(neckCollar);

    const neckRingGeo = new THREE.TorusGeometry(L.rNeck + 0.022 * S, 0.012 * S, 8, segRadial);
    const neckRingBot = makeMesh('flask_neck_ring_bot', neckRingGeo, matMetal);
    neckRingBot.rotation.x = Math.PI * 0.5;
    neckRingBot.position.set(0, collarY + 0.008 * S, 0);
    const neckRingTop = makeMesh('flask_neck_ring_top', neckRingGeo, matMetal);
    neckRingTop.rotation.x = Math.PI * 0.5;
    neckRingTop.position.set(0, collarY + collarH - 0.008 * S, 0);
    animGroup.add(neckRingBot, neckRingTop);
    neckRingGeo.dispose();

    const ribGeo = makeRoundedBox(0.016 * S, collarH * 0.72, 0.020 * S, 0.005 * S, 2, 2.3);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`flask_collar_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.cos(ang) * (L.rNeck + 0.022 * S), collarY + collarH * 0.5, Math.sin(ang) * (L.rNeck + 0.022 * S));
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const clampBoss = makeMesh(
        'flask_clamp_boss',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.012 * S, 2, 2.4)),
        matMetal
    );
    clampBoss.position.set(L.rNeck + 0.036 * S, collarY + collarH * 0.5, 0);
    animGroup.add(clampBoss);

    makeStrutBetween(
        'flask_clamp_screw_stem',
        [L.rNeck + 0.050 * S, collarY + collarH * 0.5, 0],
        [L.rNeck + 0.135 * S, collarY + collarH * 0.5, 0],
        [0.011 * S, 0.011 * S],
        matMetal,
        { embed: 0.010 * S, parent: animGroup }
    );
    const clampKnobGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.016 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]
    ], lodSeg(16, 10));
    const clampKnob = makeMesh('flask_clamp_thumb_knob', clampKnobGeo, matRubber);
    clampKnob.rotation.z = -Math.PI * 0.5;
    clampKnob.position.set(L.rNeck + 0.125 * S, collarY + collarH * 0.5, 0);
    animGroup.add(clampKnob);

    // 6. Optional Rubber Stopper, Vapor Delivery Tube & Stainless Probe
    if (hasStopper) {
        const stopperBaseY = L.flaskBaseY + L.flaskH - 0.052 * S;
        const stopperGeo = makeLatheProfile([
            [0, 0], [L.rNeck * 0.78, 0], [L.rNeck * 0.96, 0.095 * S], [L.rNeck * 0.90, 0.112 * S], [0, 0.112 * S]
        ], segRadial);
        const stopperMesh = markNamedPart(makeMesh('stopper_body', stopperGeo, matRubber));
        stopperMesh.position.set(0, stopperBaseY, 0);
        animGroup.add(stopperMesh);

        const grommetGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 16);
        const grommetL = makeMesh('stopper_grommet_l', grommetGeo, matMetal);
        grommetL.rotation.x = Math.PI * 0.5;
        grommetL.position.set(-0.032 * S, stopperBaseY + 0.110 * S, 0);
        const grommetR = makeMesh('stopper_grommet_r', grommetGeo, matMetal);
        grommetR.rotation.x = Math.PI * 0.5;
        grommetR.position.set(0.032 * S, stopperBaseY + 0.110 * S, 0);
        animGroup.add(grommetL, grommetR);
        grommetGeo.dispose();

        const tubePts = [
            [-0.032 * S, stopperBaseY + 0.030 * S, 0],
            [-0.032 * S, stopperBaseY + 0.195 * S, 0],
            [-0.058 * S, stopperBaseY + 0.258 * S, 0],
            [-0.145 * S, stopperBaseY + 0.275 * S, 0],
            [-0.225 * S, stopperBaseY + 0.225 * S, 0]
        ];
        const vaporTube = markNamedPart(makeMesh(
            'stopper_vapor_tube',
            makeTaperedTube(tubePts, 0.015 * S, lodSeg(20, 12), lodSeg(12, 8), { capEnds: true }),
            matGlass,
            false
        ));
        animGroup.add(vaporTube);

        const nozzleRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14);
        const nozzleRing = makeMesh('stopper_tube_ferrule', nozzleRingGeo, matMetal);
        nozzleRing.rotation.set(0, Math.PI * 0.5, 0.55);
        nozzleRing.position.set(-0.220 * S, stopperBaseY + 0.228 * S, 0);
        animGroup.add(nozzleRing);
        nozzleRingGeo.dispose();

        makeStrutBetween(
            'stopper_temp_probe',
            [0.032 * S, L.flaskBaseY + L.liquidBotY + 0.070 * S, 0],
            [0.032 * S, stopperBaseY + 0.185 * S, 0],
            [0.008 * S, 0.008 * S],
            matMetal,
            { embed: 0.008 * S, parent: animGroup }
        );
        const probeCap = makeMesh(
            'stopper_probe_cap',
            makeRoundedBox(0.034 * S, 0.034 * S, 0.034 * S, 0.010 * S, 2, 2.3),
            matGlow,
            false
        );
        probeCap.position.set(0.032 * S, stopperBaseY + 0.195 * S, 0);
        animGroup.add(probeCap);
    }

    // 7. Front mL Graduation Scale & Back Borosilicate Spec Decals
    const matGradDecal = makeCanvasDecal('mat_flask_grad_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.34, h * 0.14);
        ctx2d.lineTo(w * 0.34, h * 0.86);
        ctx2d.stroke();
        const marks = ['500', '400', '300', '200', '100'];
        ctx2d.font = 'bold 42px sans-serif';
        for (let i = 0; i < marks.length; i++) {
            const yy = h * (0.16 + i * 0.17);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.20, yy);
            ctx2d.lineTo(w * 0.48, yy);
            ctx2d.stroke();
            ctx2d.fillText(marks[i], w * 0.54, yy + 14, w * 0.40);
        }
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('500 mL', w * 0.18, h * 0.96, w * 0.64);
    }, { width: 256, height: 384, roughness: 0.35, metalness: 0.02, renderOrder: 7 });

    mountSurfaceDecal('flask_graduation_decal', flaskGlass, matGradDecal, [0.19 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.10 * S], conformToSurface: 'auto', parent: animGroup
    });

    const matBackDecal = makeCanvasDecal('mat_flask_back_spec', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('BORO 3.3', 38, 76, w - 76);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('500 mL ±5%', 38, 130, w - 76);
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(38, 178);
        ctx2d.lineTo(w - 38, 178);
        ctx2d.moveTo(38, 218);
        ctx2d.lineTo(w - 38, 218);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.38, metalness: 0.02, renderOrder: 7 });

    mountSurfaceDecal('flask_spec_decal_back', flaskGlass, matBackDecal, [0.17 * S, 0.17 * S], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.11 * S], conformToSurface: 'auto', parent: animGroup
    });

    // 8. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pipe_port', animGroup, [hasStopper ? -0.225 * S : 0, hasStopper ? (L.flaskBaseY + L.flaskH + 0.173 * S) : (L.flaskBaseY + L.flaskH), 0], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_erlenmeyer_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}