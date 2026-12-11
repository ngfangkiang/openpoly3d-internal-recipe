// Asset: transparent_tourbillon_smartwatch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'transparent_tourbillon_smartwatch',
    name: 'Transparent Tourbillon Luxury Smartwatch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'luxury_timepiece', 'orbital_icon'],
    sceneTags: ['smartwatch', 'tourbillon', 'luxury', 'watch', 'ecommerce', 'sapphire', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sapphire_titanium', options: ['sapphire_titanium', 'rose_gold_obsidian', 'emerald_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 0.17, min: 0.14, max: 0.24, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasCrownGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sapphire Titanium Hero',
            values: { colorway: 'sapphire_titanium', accentColor: '', caseThickness: 0.17, hasPedestal: true, hasCrownGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Ultra-Thin',
            values: { colorway: 'sapphire_titanium', accentColor: '', caseThickness: 0.14, hasPedestal: false, hasCrownGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rose Gold Complication',
            values: { colorway: 'rose_gold_obsidian', accentColor: '', caseThickness: 0.24, hasPedestal: true, hasCrownGuard: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Super-LumiNova Telemetry',
            values: { colorway: 'sapphire_titanium', accentColor: '#00E5FF', caseThickness: 0.18, hasPedestal: true, hasCrownGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Emerald Carbon Dress Edition',
            values: { colorway: 'emerald_carbon', accentColor: '#3FB950', caseThickness: 0.20, hasPedestal: true, hasCrownGuard: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ceramic_wireless_earbuds_case', 'holographic_smart_ring_dock', 'titanium_mirrorless_camera', 'modular_smart_glasses_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sapphire_titanium', 'rose_gold_obsidian', 'emerald_carbon'], 'sapphire_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.14, 0.24, 0.17);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasCrownGuard = options.hasCrownGuard !== undefined ? Boolean(options.hasCrownGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, hasPedestal, hasCrownGuard, nightMode, scale: S });

    const PALETTES = {
        sapphire_titanium: { caseMetal: '#B8C4D0', chassis: '#262C36', strap: '#1E232B', gold: '#D4A24C', glass: '#AEE4FA', ruby: '#D91E48', glow: '#00E5FF' },
        rose_gold_obsidian: { caseMetal: '#D89B7C', chassis: '#1E1B1E', strap: '#2A2220', gold: '#E2B45C', glass: '#E5EEF5', ruby: '#C9184A', glow: '#FF9E2C' },
        emerald_carbon: { caseMetal: '#49545C', chassis: '#1C2422', strap: '#1E2A26', gold: '#CFA049', glass: '#B5F0DE', ruby: '#E0245E', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.sapphire_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.64 * S,
        caseW: 0.54 * S,
        caseH: 0.64 * S,
        caseD: caseThickness * S,
        caseY: hasPedestal ? (0.14 + 0.58) * S : 0,
        rAperture: 0.205 * S,
        rTourb: 0.072 * S,
        rGear: 0.050 * S,
        rCrown: 0.056 * S,
        rRotor: 0.165 * S,
        strapBackZ: -0.34 * S
    });

    const matCaseMetal = makeMat('mat_watch_case_metal', 'metal_hardware', {
        color: pal.caseMetal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matChassis = makeMat('mat_watch_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.65, microKind: 'carbon_weave'
    });
    const matStrap = makeMat('mat_watch_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGold = makeMat('mat_watch_gold_gear', 'metal_hardware', {
        color: pal.gold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRuby = makeMat('mat_watch_ruby', 'cloth_accent', {
        color: pal.ruby, roughness: 0.10, metalness: 0.16, hdrClearcoat: 0.85
    });
    const matSapphire = makeMat('mat_watch_sapphire_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_watch_lume_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sapphire_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_watch_case_metal) matByName.mat_watch_case_metal.color.set(p.caseMetal);
        if (matByName.mat_watch_chassis) matByName.mat_watch_chassis.color.set(p.chassis);
        if (matByName.mat_watch_strap) matByName.mat_watch_strap.color.set(p.strap);
        if (matByName.mat_watch_gold_gear) matByName.mat_watch_gold_gear.color.set(p.gold);
        if (matByName.mat_watch_sapphire_glass) matByName.mat_watch_sapphire_glass.color.set(p.glass);
        if (matByName.mat_watch_lume_glow) {
            matByName.mat_watch_lume_glow.color.set(g);
            setDayEmissive(matByName.mat_watch_lume_glow, g, 0.35);
            setNightEmissive(matByName.mat_watch_lume_glow, g, 1.48);
        }
    });

    // ---- 1. Luxury Magnetic Charging Plinth & Stand (Conditional Structure) ----
    let plinthMesh = null;
    if (hasPedestal) {
        plinthMesh = markNamedPart(makeMesh('watch_charging_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matStrap));
        plinthMesh.position.set(0, L.plinthH * 0.5, -0.06 * S);
        animGroup.add(plinthMesh);

        const plinthTrim = makeMesh('watch_plinth_trim_collar', makeRoundedBox(L.plinthW * 0.90, 0.024 * S, L.plinthD * 0.88, 0.012 * S, 2, 2.6), matCaseMetal);
        plinthTrim.position.set(0, L.plinthH + 0.008 * S, -0.06 * S);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCaseMetal);
                foot.position.set(sx * L.plinthW * 0.39, 0.012 * S, -0.06 * S + sz * L.plinthD * 0.37);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('watch_spec_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.6), matCaseMetal));
        mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F131A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F4F7FA';
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('TOURBILLON OS', 32, 68, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText('CAL. 01 · SAPPHIRE · 10 ATM', 32, 118, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('watch_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPortBay = makeMesh('watch_plinth_usb_bay', makeRecessedPanel(0.18 * S, 0.064 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' }), matChassis);
        rearPortBay.position.set(0, L.plinthH * 0.5, -0.06 * S - L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearPortBay);

        const standCol = makeMesh('watch_stand_column', makeTaperedTube([
            [0, L.plinthH - 0.01 * S, -0.16 * S],
            [0, L.plinthH + 0.14 * S, -0.18 * S],
            [0, L.caseY - L.caseH * 0.52, -0.15 * S]
        ], [0.072 * S, 0.056 * S, 0.048 * S], 12, 12), matCaseMetal);
        const standSaddle = makeMesh('watch_stand_cradle', makeRoundedBox(0.30 * S, 0.052 * S, 0.13 * S, 0.018 * S, 2, 2.5), matChassis);
        standSaddle.position.set(0, L.caseY - L.caseH * 0.54, -0.14 * S);
        const standRearArm = makeMesh('watch_stand_rear_support', makeTaperedTube([
            [0, L.plinthH + 0.12 * S, -0.18 * S],
            [0, L.caseY - 0.16 * S, -0.32 * S],
            [0, L.caseY - 0.02 * S, L.strapBackZ + 0.01 * S]
        ], [0.036 * S, 0.028 * S, 0.024 * S], 10, 10), matCaseMetal);
        animGroup.add(standCol, standSaddle, standRearArm);
    }

    // ---- 2. Sculpted Watch Strap Loop, Lugs & Deployant Clasp ----
    const strapPts = [
        [0, L.caseY + L.caseH * 0.43, -0.01 * S],
        [0, L.caseY + L.caseH * 0.57, -0.12 * S],
        [0, L.caseY + L.caseH * 0.38, -0.29 * S],
        [0, L.caseY, L.strapBackZ],
        [0, L.caseY - L.caseH * 0.38, -0.29 * S],
        [0, L.caseY - L.caseH * 0.57, -0.12 * S],
        [0, L.caseY - L.caseH * 0.43, -0.01 * S]
    ];
    const strapBand = markNamedPart(makeMesh('watch_strap_band', makeTaperedTube(strapPts, 0.145 * S, 28, 10, {
        profile: 'strap', aspect: 0.18, widthHint: [1, 0, 0]
    }), matStrap));
    animGroup.add(strapBand);

    const lugGeo = makeRoundedBox(0.068 * S, 0.12 * S, L.caseD * 0.68, 0.016 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const lug = makeMesh(`watch_case_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matCaseMetal);
            lug.position.set(sx * 0.175 * S, L.caseY + sy * (L.caseH * 0.47), -0.015 * S);
            lug.rotation.x = sy * 0.22;
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    const ribGeo = makeRoundedBox(0.26 * S, 0.026 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    for (const sy of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            const rib = makeMesh(`watch_strap_rib_${sy > 0 ? 't' : 'b'}_${i}`, ribGeo, matChassis);
            rib.position.set(0, L.caseY + sy * (L.caseH * (0.55 - i * 0.065)), (-0.11 - i * 0.068) * S);
            rib.rotation.x = sy * (0.45 + i * 0.32);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const claspMain = markNamedPart(makeMesh('watch_deployant_clasp', makeRoundedBox(0.31 * S, 0.14 * S, 0.044 * S, 0.012 * S, 2, 2.5), matCaseMetal));
    claspMain.position.set(0, L.caseY, L.strapBackZ - 0.018 * S);
    const claspBar = makeMesh('watch_clasp_latch', makeRoundedBox(0.18 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matGold);
    claspBar.position.set(0, L.caseY, L.strapBackZ - 0.042 * S);
    animGroup.add(claspMain, claspBar);

    // ---- 3. Transparent Tonneau Watch Case & Sapphire Crystals ----
    const outerPts = [];
    const nOuter = 32;
    for (let i = 0; i < nOuter; i++) {
        const a = (i / nOuter) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const sgnX = ca < 0 ? -1 : 1;
        const sgnY = sa < 0 ? -1 : 1;
        outerPts.push([
            sgnX * Math.pow(Math.abs(ca), 0.72) * (L.caseW * 0.5),
            sgnY * Math.pow(Math.abs(sa), 0.72) * (L.caseH * 0.5)
        ]);
    }
    const holePts = [];
    const nHole = 28;
    for (let i = 0; i < nHole; i++) {
        const a = -(i / nHole) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rAperture, Math.sin(a) * L.rAperture]);
    }

    const caseFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.caseD * 0.74, 0.018 * S, {
        axis: 'z', bevelSegments: 2, holes: [holePts]
    }));
    const caseFrame = markNamedPart(makeMesh('watch_tonneau_case', caseFrameGeo, matCaseMetal));
    caseFrame.position.set(0, L.caseY, 0);
    animGroup.add(caseFrame);

    const innerBezelRing = makeMesh('watch_chapter_ring', new THREE.TorusGeometry(L.rAperture, 0.014 * S, 8, 28), matChassis);
    innerBezelRing.position.set(0, L.caseY, L.caseD * 0.34);
    const rearBezelRing = makeMesh('watch_caseback_ring', new THREE.TorusGeometry(L.rAperture, 0.015 * S, 8, 28), matChassis);
    rearBezelRing.position.set(0, L.caseY, -L.caseD * 0.34);
    animGroup.add(innerBezelRing, rearBezelRing);

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rAperture * 1.02, 0],
        [L.rAperture * 0.96, 0.014 * S],
        [L.rAperture * 0.65, 0.030 * S],
        [0, 0.036 * S]
    ], 24);
    const frontSapphire = markNamedPart(makeMesh('watch_front_sapphire', domeGeo, matSapphire, false));
    frontSapphire.rotation.x = Math.PI * 0.5;
    frontSapphire.position.set(0, L.caseY, L.caseD * 0.38);
    const rearSapphire = markNamedPart(makeMesh('watch_rear_sapphire', domeGeo, matSapphire, false));
    rearSapphire.rotation.x = -Math.PI * 0.5;
    rearSapphire.position.set(0, L.caseY, -L.caseD * 0.38);
    animGroup.add(frontSapphire, rearSapphire);
    domeGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.014 * S, 6);
    screwGeo.rotateX(Math.PI * 0.5);
    const screwCoords = [
        [-0.17, 0.24], [0.17, 0.24], [-0.21, 0.11], [0.21, 0.11],
        [-0.21, -0.11], [0.21, -0.11], [-0.17, -0.24], [0.17, -0.24]
    ];
    for (const [idx, [sx, sy]] of screwCoords.entries()) {
        const screwF = makeMesh(`watch_bezel_screw_f_${idx}`, screwGeo, matGold);
        screwF.position.set(sx * S, L.caseY + sy * S, L.caseD * 0.40);
        animGroup.add(screwF);
        if (idx % 2 === 0) {
            const screwB = makeMesh(`watch_bezel_screw_b_${idx}`, screwGeo, matGold);
            screwB.position.set(sx * S, L.caseY + sy * S, -L.caseD * 0.40);
            animGroup.add(screwB);
        }
    }
    screwGeo.dispose();

    // ---- 4. Digital Crown, Chronograph Pushers & Side Acoustic Vent ----
    const crownLathe = makeLatheProfile([
        [0, 0], [L.rCrown * 0.55, 0], [L.rCrown * 0.55, 0.022 * S],
        [L.rCrown, 0.028 * S], [L.rCrown, 0.072 * S], [L.rCrown * 0.78, 0.084 * S], [0, 0.084 * S]
    ], 16);
    const digitalCrown = markNamedPart(makeMesh('watch_digital_crown', crownLathe, matCaseMetal));
    digitalCrown.rotation.z = -Math.PI * 0.5;
    digitalCrown.position.set(L.caseW * 0.5 - 0.012 * S, L.caseY, 0);
    crownLathe.dispose();

    const crownAccent = makeMesh('watch_crown_lume_ring', new THREE.TorusGeometry(L.rCrown * 0.88, 0.008 * S, 8, 20), matGlow, false);
    crownAccent.rotation.y = Math.PI * 0.5;
    crownAccent.position.set(L.caseW * 0.5 + 0.044 * S, L.caseY, 0);
    animGroup.add(digitalCrown, crownAccent);

    if (hasCrownGuard) {
        const guardGeo = makeRoundedBox(0.056 * S, 0.24 * S, L.caseD * 0.58, 0.014 * S, 2, 2.5);
        const crownGuard = markNamedPart(makeMesh('watch_crown_guard', guardGeo, matChassis));
        crownGuard.position.set(L.caseW * 0.5 + 0.006 * S, L.caseY, 0);
        guardGeo.dispose();
        animGroup.add(crownGuard);

        const pusherGeo = makeRoundedBox(0.058 * S, 0.062 * S, 0.048 * S, 0.012 * S, 2, 2.4);
        for (const sy of [-1, 1]) {
            const pusher = makeMesh(`watch_chrono_pusher_${sy > 0 ? 'top' : 'bot'}`, pusherGeo, matGold);
            pusher.position.set(L.caseW * 0.5 + 0.014 * S, L.caseY + sy * 0.145 * S, 0);
            animGroup.add(pusher);
        }
        pusherGeo.dispose();
    }

    const speakerBay = makeMesh('watch_left_speaker_vent', makeRecessedPanel(0.032 * S, 0.18 * S, 0.072 * S, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '-x' }), matChassis);
    speakerBay.position.set(-L.caseW * 0.5 + 0.006 * S, L.caseY + 0.04 * S, 0);
    const actionBtn = makeMesh('watch_action_button', makeRoundedBox(0.032 * S, 0.088 * S, 0.052 * S, 0.010 * S, 2, 2.4), matGold);
    actionBtn.position.set(-L.caseW * 0.5 - 0.006 * S, L.caseY - 0.11 * S, 0);
    animGroup.add(speakerBay, actionBtn);

    // ---- 5. Skeletonized Horology Bridges, Tourbillon & Smart HUD ----
    const bridgeH = makeMesh('watch_skeleton_bridge_mid', makeRoundedBox(L.rAperture * 1.92, 0.042 * S, 0.022 * S, 0.008 * S, 2, 2.4), matChassis);
    bridgeH.position.set(0, L.caseY, -0.008 * S);
    const bridgeV = makeMesh('watch_skeleton_bridge_vert', makeRoundedBox(0.036 * S, L.rAperture * 1.90, 0.020 * S, 0.008 * S, 2, 2.4), matChassis);
    bridgeV.position.set(0, L.caseY, -0.014 * S);
    const tourbBridge = makeMesh('watch_tourbillon_bridge', makeRoundedBox(0.24 * S, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.4), matGold);
    tourbBridge.position.set(0, L.caseY - 0.095 * S, 0.036 * S);
    animGroup.add(bridgeH, bridgeV, tourbBridge);

    const hudBacking = markNamedPart(makeMesh('watch_smart_hud_plate', makeRoundedBox(0.22 * S, 0.105 * S, 0.018 * S, 0.014 * S, 2, 2.5), matChassis));
    hudBacking.position.set(0, L.caseY + 0.102 * S, 0.018 * S);
    animGroup.add(hudBacking);

    const matHud = makeCanvasDecal('mat_watch_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#090D14';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 92px monospace';
        ctx2d.fillText('10:09', 42, 138, 280);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('72 BPM', 345, 92, 145);
        ctx2d.fillStyle = '#E2B45C';
        ctx2d.font = 'bold 32px monospace';
        ctx2d.fillText('98% PWR', 345, 148, 145);
        ctx2d.fillStyle = '#243040';
        ctx2d.fillRect(42, 186, 428, 18);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(42, 186, 360, 18);
    }, {
        width: 512, height: 240, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('watch_smart_hud_screen', hudBacking, matHud, [0.196 * S, 0.084 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Flying Tourbillon Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.caseY - 0.095 * S, 0.014 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cageRing = makeMesh('watch_tourbillon_cage', new THREE.TorusGeometry(L.rTourb, 0.009 * S, 8, 24), matCaseMetal);
    const balanceCogGeo = makeBeveledExtrude(makeCogPoints(16, L.rTourb * 0.86, L.rTourb * 0.70, 0.5), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const balanceWheel = makeMesh('watch_tourbillon_balance', balanceCogGeo, matGold);
    const tourbCoreGlow = makeMesh('watch_tourbillon_lume_ring', new THREE.TorusGeometry(L.rTourb * 0.42, 0.006 * S, 6, 18), matGlow, false);
    const tourbRuby = makeMesh('watch_tourbillon_ruby', new THREE.SphereGeometry(0.014 * S, 8, 6), matRuby);
    tourbRuby.position.set(0, 0, 0.014 * S);
    corePivot.add(cageRing, balanceWheel, tourbCoreGlow, tourbRuby);

    const spokeGeo = makeRoundedBox(L.rTourb * 1.85, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const spoke = makeMesh(`watch_tourbillon_spoke_${i}`, spokeGeo, matCaseMetal);
        spoke.rotation.z = (i * Math.PI) / 3;
        corePivot.add(spoke);
    }
    spokeGeo.dispose();

    // Secondary Escapement Gear Pivot
    const gearPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [-0.105 * S, L.caseY + 0.004 * S, 0.004 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearGeo = makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.76, 0.5), 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const gearMesh = makeMesh('watch_escapement_gear', gearGeo, matGold);
    const gearRuby = makeMesh('watch_escapement_ruby', new THREE.SphereGeometry(0.012 * S, 8, 6), matRuby);
    gearRuby.position.set(0, 0, 0.010 * S);
    gearPivot.add(gearMesh, gearRuby);

    const rightGear = makeMesh('watch_mainspring_barrel', gearGeo, matCaseMetal);
    rightGear.position.set(0.108 * S, L.caseY + 0.004 * S, 0.004 * S);
    const rightRuby = makeMesh('watch_barrel_ruby', new THREE.SphereGeometry(0.012 * S, 8, 6), matRuby);
    rightRuby.position.set(0.108 * S, L.caseY + 0.004 * S, 0.014 * S);
    animGroup.add(rightGear, rightRuby);
    gearGeo.dispose();

    // 12 Luminous Hour Indices & Skeleton Hands
    const batonGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const isCardinal = i % 3 === 0;
        const baton = makeMesh(`watch_hour_index_${i}`, batonGeo, isCardinal ? matGlow : matGold, !isCardinal);
        baton.position.set(Math.sin(ang) * (L.rAperture * 0.88), L.caseY + Math.cos(ang) * (L.rAperture * 0.88), L.caseD * 0.28);
        baton.rotation.z = -ang;
        animGroup.add(baton);
    }
    batonGeo.dispose();

    const handHour = makeMesh('watch_hand_hour', makeRoundedBox(0.018 * S, 0.11 * S, 0.008 * S, 0.003 * S, 1, 2.2), matGold);
    handHour.position.set(-0.038 * S, L.caseY + 0.022 * S, L.caseD * 0.31);
    handHour.rotation.z = 1.05;
    const handMin = makeMesh('watch_hand_minute', makeRoundedBox(0.014 * S, 0.16 * S, 0.008 * S, 0.003 * S, 1, 2.2), matCaseMetal);
    handMin.position.set(0.055 * S, L.caseY + 0.032 * S, L.caseD * 0.33);
    handMin.rotation.z = -1.02;
    const centerCap = makeMesh('watch_hand_arbor', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.020 * S, 10), matGold);
    centerCap.rotation.x = Math.PI * 0.5;
    centerCap.position.set(0, L.caseY, L.caseD * 0.33);
    animGroup.add(handHour, handMin, centerCap);

    // ---- 6. Exhibition Caseback Rotor & Biometric Optical Sensor Array ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.caseY, -L.caseD * 0.22], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = Math.PI + (i / 14) * Math.PI;
        rotorPts.push([Math.cos(a) * L.rRotor, Math.sin(a) * L.rRotor]);
    }
    for (let i = 14; i >= 0; i--) {
        const a = Math.PI + (i / 14) * Math.PI;
        rotorPts.push([Math.cos(a) * (L.rRotor * 0.45), Math.sin(a) * (L.rRotor * 0.45)]);
    }
    const rotorMesh = makeMesh('watch_rear_winding_rotor', makeBeveledExtrude(rotorPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }), matGold);
    const rotorHub = makeMesh('watch_rear_rotor_hub', new THREE.CylinderGeometry(0.042 * S, 0.042 * S, 0.022 * S, 12), matCaseMetal);
    rotorHub.rotation.x = Math.PI * 0.5;
    rotorPivot.add(rotorMesh, rotorHub);

    const sensorRing = makeMesh('watch_ppg_sensor_ring', new THREE.TorusGeometry(0.072 * S, 0.012 * S, 8, 20), matChassis);
    sensorRing.position.set(0, L.caseY, -L.caseD * 0.31);
    animGroup.add(sensorRing);

    const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const led = makeMesh(`watch_ppg_diode_${i}`, ledGeo, matGlow, false);
        led.position.set(Math.cos(a) * 0.046 * S, L.caseY + Math.sin(a) * 0.046 * S, -L.caseD * 0.32);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // ---- 7. Standard Sockets, Colliders & Finalization ----
    addSocket('label_anchor', animGroup, [0, L.caseY + L.caseH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_smartwatch_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}