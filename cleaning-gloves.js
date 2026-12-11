// Asset: cleaning_gloves | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Pair of sculpted rubber household cleaning gloves on a drying showcase plinth with palm grip, rolled cuffs, and soap suds.

export const meta = {
    id: 'cleaning_gloves',
    name: 'Household Cleaning Gloves Pair',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display'],
    sceneTags: ['cleaning', 'gloves', 'rubber', 'household', 'ecommerce', 'product', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunshine_yellow', options: ['sunshine_yellow', 'mint_teal', 'rose_coral', 'cobalt_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cuffLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.05 },
        hasDryingStand: { type: 'boolean', group: 'structure', default: true },
        hasFoamBubbles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunshine Yellow Pair', values: { colorway: 'sunshine_yellow', accentColor: '', cuffLength: 0.34, hasDryingStand: true, hasFoamBubbles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Tray', values: { colorway: 'mint_teal', accentColor: '', cuffLength: 0.24, hasDryingStand: false, hasFoamBubbles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy-Duty Cobalt Gauntlets', values: { colorway: 'cobalt_pro', accentColor: '', cuffLength: 0.44, hasDryingStand: true, hasFoamBubbles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Showcase Display', values: { colorway: 'sunshine_yellow', accentColor: '#00E5FF', cuffLength: 0.39, hasDryingStand: true, hasFoamBubbles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Coral Stand Only', values: { colorway: 'rose_coral', accentColor: '#FF9E2C', cuffLength: 0.29, hasDryingStand: true, hasFoamBubbles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dish_soap_dispenser', 'scrub_sponge_caddy', 'microfiber_mop_bucket', 'spray_cleaner_bottle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunshine_yellow', 'mint_teal', 'rose_coral', 'cobalt_pro'], 'sunshine_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cuffLength = clamp(options.cuffLength, 0.24, 0.44, 0.34);
    const hasDryingStand = options.hasDryingStand !== undefined ? Boolean(options.hasDryingStand) : true;
    const hasFoamBubbles = options.hasFoamBubbles !== undefined ? Boolean(options.hasFoamBubbles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cuffLength, hasDryingStand, hasFoamBubbles, nightMode, scale: S });

    const PALETTES = {
        sunshine_yellow: { glove: '#F6C431', grip: '#E09F1F', liner: '#FFF6E5', plinth: '#252A34', metal: '#B8C4D0', glow: '#00E5FF' },
        mint_teal: { glove: '#47C4A8', grip: '#2E9982', liner: '#F2FAF8', plinth: '#263038', metal: '#C4D0DC', glow: '#3FB950' },
        rose_coral: { glove: '#EC6B7E', grip: '#C94A5E', liner: '#FFF2F4', plinth: '#2E252B', metal: '#D4A24C', glow: '#FF9E2C' },
        cobalt_pro: { glove: '#2F6FD6', grip: '#1E4FA0', liner: '#EEF5FB', plinth: '#1F242D', metal: '#B8C4D0', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunshine_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: (hasDryingStand ? 0.88 : 0.82) * S,
        plinthH: (hasDryingStand ? 0.12 : 0.068) * S,
        plinthD: (hasDryingStand ? 0.56 : 0.48) * S,
        cuffH: cuffLength * S,
        rCuffBot: 0.122 * S,
        rCuffWrist: 0.088 * S,
        palmW: 0.225 * S,
        palmH: 0.235 * S,
        palmD: 0.082 * S,
        gloveSepX: 0.225 * S,
        gloveBaseY: (hasDryingStand ? 0.18 : 0.065) * S,
        rTubeStand: 0.017 * S,
        standBackZ: -0.145 * S,
        topSparkleY: ((hasDryingStand ? 0.18 : 0.065) + cuffLength + 0.56) * S
    });

    const matGlove = makeMat('mat_glove_latex', 'primary_surface', {
        color: pal.glove, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.22,
        microTexture: true, microKind: 'rubber', normalScale: 0.28,
        aoMode: 'warm'
    });
    const matGrip = makeMat('mat_glove_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.62, metalness: 0.02,
        microTexture: true, microKind: 'knurled_grip', normalScale: 0.55,
        aoMode: 'warm'
    });
    const matLiner = makeMat('mat_glove_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.35,
        aoMode: 'warm'
    });
    const matPlinth = makeMat('mat_showcase_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.30
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBubble = makeMat('mat_soap_bubble', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matFoam = makeMat('mat_soap_foam', 'organic_skin', {
        color: '#F8FCFF', roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_sparkle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunshine_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glove_latex) matByName.mat_glove_latex.color.set(p.glove);
        if (matByName.mat_glove_grip) matByName.mat_glove_grip.color.set(p.grip);
        if (matByName.mat_glove_liner) matByName.mat_glove_liner.color.set(p.liner);
        if (matByName.mat_showcase_plinth) matByName.mat_showcase_plinth.color.set(p.plinth);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_sparkle_glow) {
            matByName.mat_sparkle_glow.color.set(g);
            setDayEmissive(matByName.mat_sparkle_glow, g, 0.32);
            setNightEmissive(matByName.mat_sparkle_glow, g, 1.45);
        }
    });

    // 1. Plinth / Drip Tray Base
    const plinth = markNamedPart(makeMesh(
        'glove_display_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinth);

    const dripBasin = makeMesh(
        'glove_drip_basin',
        makeRecessedPanel(L.plinthW * 0.84, 0.032 * S, L.plinthD * 0.76, 0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' }),
        matPlinth
    );
    dripBasin.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(dripBasin);

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * L.plinthW * 0.39, 0.012 * S, sz * L.plinthD * 0.37);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const rearTrimBar = makeMesh(
        'plinth_rear_trim',
        makeRoundedBox(L.plinthW * 0.56, 0.034 * S, 0.028 * S, 0.008 * S, 2, 2.5),
        matMetal
    );
    mountOnBounds(rearTrimBar, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

    // 2. Front Spec Plaque & Optional Chrome Drying Stand
    if (hasDryingStand) {
        const plaqueHousing = markNamedPart(makeMesh(
            'glove_spec_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_glove_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141923';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('PRO-GRIP LATEX', 32, 66, w - 150);
            ctx2d.fillStyle = '#B8C4D0';
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('WATERPROOF · HEAVY DUTY', 32, 108, w - 150);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w - 110, 32, 76, 78);
            ctx2d.fillStyle = '#141923';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('M/L', w - 72, 83, 68);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('glove_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledStrip = makeMesh(
            'plinth_accent_led',
            makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4),
            matGlow, false
        );
        ledStrip.position.set(0, L.plinthH + 0.014 * S, L.plinthD * 0.43);
        animGroup.add(ledStrip);

        // Twin Chrome Drying Rack Uprights + Rear Crossbar
        const standTopY = L.gloveBaseY + L.cuffH * 0.72;
        for (const sx of [-1, 1]) {
            const sideTag = sx < 0 ? 'l' : 'r';
            const xStand = sx * L.gloveSepX;
            const collar = makeMesh(
                `drying_post_collar_${sideTag}`,
                makeLatheProfile([[0, 0], [0.044 * S, 0], [0.040 * S, 0.022 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 14),
                matMetal
            );
            collar.position.set(xStand, L.plinthH + 0.006 * S, L.standBackZ);
            animGroup.add(collar);

            const armPts = [
                [xStand, L.plinthH + 0.018 * S, L.standBackZ],
                [xStand, L.gloveBaseY + L.cuffH * 0.34, L.standBackZ],
                [xStand, standTopY, L.standBackZ * 0.52],
                [xStand, standTopY + 0.03 * S, 0.005 * S],
                [xStand, L.gloveBaseY + L.cuffH * 0.25, 0.005 * S]
            ];
            const rackArm = markNamedPart(makeMesh(
                `drying_rack_arm_${sideTag}`,
                makeTaperedTube(armPts, L.rTubeStand, 16, 10, { capEnds: true }),
                matMetal
            ));
            animGroup.add(rackArm);
        }

        const crossY = L.plinthH + 0.14 * S;
        makeStrutBetween(
            'drying_rack_crossbar',
            [-L.gloveSepX, crossY, L.standBackZ],
            [L.gloveSepX, crossY, L.standBackZ],
            L.rTubeStand * 0.85,
            matMetal,
            { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
        );
        const rearMedallion = makeMesh(
            'drying_rack_rear_badge',
            makeRoundedBox(0.11 * S, 0.064 * S, 0.024 * S, 0.010 * S, 2, 2.5),
            matPlinth
        );
        rearMedallion.position.set(0, crossY, L.standBackZ - 0.004 * S);
        animGroup.add(rearMedallion);
    }

    // 3. Sculpted Pair of Cleaning Gloves (Left & Right)
    const matCuffStamp = makeCanvasDecal('mat_glove_cuff_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.quadraticCurveTo(w * 0.68, h * 0.55, w * 0.5, h * 0.76);
        ctx2d.quadraticCurveTo(w * 0.32, h * 0.55, w * 0.5, h * 0.22);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, alphaTest: 0.25, roughness: 0.42 });

    const fingerSpecs = [
        { key: 'pinky', xFrac: -0.37, len: 0.165, rBase: 0.025, rTip: 0.018, splayX: -0.026, curlZ: 0.028 },
        { key: 'ring', xFrac: -0.13, len: 0.215, rBase: 0.028, rTip: 0.020, splayX: -0.010, curlZ: 0.036 },
        { key: 'middle', xFrac: 0.12, len: 0.238, rBase: 0.030, rTip: 0.021, splayX: 0.008, curlZ: 0.034 },
        { key: 'index', xFrac: 0.36, len: 0.210, rBase: 0.029, rTip: 0.020, splayX: 0.028, curlZ: 0.030 }
    ];

    for (const side of [-1, 1]) {
        const tag = side < 0 ? 'l' : 'r';
        const gloveGrp = markNamedPart(makeGroup(`cleaning_glove_${tag}`));
        const yawAngle = side < 0 ? 0.24 : -0.28;
        const rollAngle = side < 0 ? 0.08 : -0.09;
        const yBoost = side > 0 ? 0.018 * S : 0;
        const zBoost = side > 0 ? 0.022 * S : -0.012 * S;
        gloveGrp.position.set(side * L.gloveSepX, L.gloveBaseY + yBoost, zBoost);
        gloveGrp.rotation.set(0.04, yawAngle, rollAngle);
        animGroup.add(gloveGrp);

        // 3a. Flared Gauntlet Cuff (watertight lathe)
        const cuffPairs = [
            [0, 0],
            [L.rCuffBot * 0.88, 0],
            [L.rCuffBot, 0.018 * S],
            [L.rCuffBot * 0.94, L.cuffH * 0.28],
            [L.rCuffWrist * 1.04, L.cuffH * 0.68],
            [L.rCuffWrist * 0.96, L.cuffH * 0.92],
            [L.rCuffWrist * 1.05, L.cuffH + 0.015 * S],
            [0, L.cuffH + 0.015 * S]
        ];
        const cuffMesh = markNamedPart(makeMesh(
            `glove_cuff_${tag}`,
            makeLatheProfile(cuffPairs, 18, [1.08, 1.0, 0.72]),
            matGlove
        ));
        gloveGrp.add(cuffMesh);

        // Rolled Drip-Catch Rim + Soft Cotton-Flock Inner Liner Band
        const rolledRimGeo = new THREE.TorusGeometry(L.rCuffBot * 0.97, 0.017 * S, 10, 22);
        const rolledRim = makeMesh(`glove_cuff_rim_${tag}`, rolledRimGeo, matGrip);
        rolledRim.rotation.x = Math.PI * 0.5;
        rolledRim.scale.set(1.08, 0.72, 1.0);
        rolledRim.position.set(0, 0.016 * S, 0);
        gloveGrp.add(rolledRim);
        rolledRimGeo.dispose();

        const linerGeo = new THREE.TorusGeometry(L.rCuffBot * 0.82, 0.014 * S, 8, 18);
        const linerMesh = makeMesh(`glove_cuff_liner_${tag}`, linerGeo, matLiner);
        linerMesh.rotation.x = Math.PI * 0.5;
        linerMesh.scale.set(1.06, 0.70, 1.0);
        linerMesh.position.set(0, 0.006 * S, 0);
        gloveGrp.add(linerMesh);
        linerGeo.dispose();

        // Wrist Flex Ribs (2 bands)
        for (let rIdx = 0; rIdx < 2; rIdx++) {
            const ribY = L.cuffH * (0.76 + rIdx * 0.11);
            const ribGeo = new THREE.TorusGeometry(L.rCuffWrist * (1.03 - rIdx * 0.02), 0.0085 * S, 8, 18);
            const ribMesh = makeMesh(`glove_wrist_rib_${tag}_${rIdx + 1}`, ribGeo, matGrip);
            ribMesh.rotation.x = Math.PI * 0.5;
            ribMesh.scale.set(1.08, 0.73, 1.0);
            ribMesh.position.set(0, ribY, 0);
            gloveGrp.add(ribMesh);
            ribGeo.dispose();
        }

        // Outer-Rear Molded Hanging Tab + Brass/Steel Grommet (Back-3/4 polish)
        const tabX = side * (L.rCuffBot * 1.02);
        const hangTab = makeMesh(
            `glove_hang_tab_${tag}`,
            makeRoundedBox(0.044 * S, 0.052 * S, 0.016 * S, 0.006 * S, 2, 2.4),
            matGrip
        );
        hangTab.position.set(tabX, 0.058 * S, -0.022 * S);
        hangTab.rotation.y = side * 0.35;
        gloveGrp.add(hangTab);

        const rGrommet = 0.012 * S;
        const gromGeo = new THREE.TorusGeometry(rGrommet, 0.0038 * S, 6, 12);
        const gromMesh = makeMesh(`glove_hang_grommet_${tag}`, gromGeo, matMetal);
        gromMesh.position.set(tabX + side * 0.008 * S, 0.058 * S, -0.024 * S);
        gromMesh.rotation.y = side * 0.35;
        gloveGrp.add(gromMesh);
        gromGeo.dispose();

        // 3b. Sculpted Palm & Back-of-Hand
        const palmCenterY = L.cuffH + L.palmH * 0.46;
        const palmMesh = markNamedPart(makeMesh(
            `glove_palm_${tag}`,
            makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.032 * S, 3, 2.35, 1.12),
            matGlove
        ));
        palmMesh.position.set(0, palmCenterY, 0.004 * S);
        gloveGrp.add(palmMesh);

        // Palm Textured Grip Pads (+Z front face)
        const palmPad = makeMesh(
            `glove_palm_grip_pad_${tag}`,
            makeRoundedBox(L.palmW * 0.72, L.palmH * 0.56, 0.018 * S, 0.007 * S, 2, 2.3),
            matGrip
        );
        palmPad.position.set(0, palmCenterY + 0.006 * S, L.palmD * 0.45);
        gloveGrp.add(palmPad);

        for (let gIdx = 0; gIdx < 3; gIdx++) {
            const gripBar = makeMesh(
                `glove_palm_rib_${tag}_${gIdx + 1}`,
                makeRoundedBox(L.palmW * 0.54, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2),
                matGlove
            );
            gripBar.position.set(0, palmCenterY + (-0.038 + gIdx * 0.042) * S, L.palmD * 0.54);
            gloveGrp.add(gripBar);
        }

        // Back-of-Hand Knuckle Flex Grooves (-Z rear face)
        for (let kIdx = 0; kIdx < 2; kIdx++) {
            const knuckleRidge = makeMesh(
                `glove_dorsal_ridge_${tag}_${kIdx + 1}`,
                makeRoundedBox(L.palmW * 0.68, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.3),
                matGrip
            );
            knuckleRidge.position.set(0, palmCenterY + (0.045 + kIdx * 0.028) * S, -L.palmD * 0.46);
            gloveGrp.add(knuckleRidge);
        }

        // Droplet Care Stamp Decal on Cuff Outer Face
        mountSurfaceDecal(`glove_cuff_badge_${tag}`, cuffMesh, matCuffStamp, [0.068 * S, 0.068 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S,
            offsetUV: [0, -0.02 * S], parent: gloveGrp
        });

        // 3c. Four Sculpted Fingers (mirrored X by side so pinky is outer, index is inner)
        const knuckleBaseY = L.cuffH + L.palmH * 0.86;
        for (const fSpec of fingerSpecs) {
            const xRoot = (-side) * (fSpec.xFrac * L.palmW);
            const xSplay = (-side) * (fSpec.splayX * S);
            const fLen = fSpec.len * S;
            const rBase = fSpec.rBase * S;
            const rTip = fSpec.rTip * S;
            const fPts = [
                [xRoot, knuckleBaseY - 0.018 * S, 0.002 * S],
                [xRoot + xSplay * 0.35, knuckleBaseY + fLen * 0.38, fSpec.curlZ * 0.30 * S],
                [xRoot + xSplay * 0.78, knuckleBaseY + fLen * 0.74, fSpec.curlZ * 0.75 * S],
                [xRoot + xSplay, knuckleBaseY + fLen, fSpec.curlZ * S]
            ];
            const fingerMesh = makeMesh(
                `glove_finger_${fSpec.key}_${tag}`,
                makeTaperedTube(fPts, [rBase, rBase * 0.94, rBase * 0.84, rTip], 10, 8, { capEnds: true }),
                matGlove
            );
            gloveGrp.add(fingerMesh);

            const tipPad = makeMesh(
                `glove_tip_pad_${fSpec.key}_${tag}`,
                makeRoundedBox(rTip * 1.35, rTip * 1.65, rTip * 0.65, rTip * 0.25, 2, 2.2),
                matGrip
            );
            tipPad.position.set(xRoot + xSplay * 0.96, knuckleBaseY + fLen * 0.92, fSpec.curlZ * S + rTip * 0.62);
            tipPad.rotation.x = 0.28;
            gloveGrp.add(tipPad);
        }

        // 3d. Opposable Sculpted Thumb (on inner side of palm)
        const thumbSign = -side;
        const thumbBaseX = thumbSign * (L.palmW * 0.42);
        const thumbBaseY = L.cuffH + L.palmH * 0.30;
        const thumbPad = makeMesh(
            `glove_thumb_pad_${tag}`,
            makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.85, seed: side > 0 ? 11 : 23 }),
            matGlove
        );
        thumbPad.position.set(thumbBaseX * 0.86, thumbBaseY + 0.012 * S, 0.016 * S);
        gloveGrp.add(thumbPad);

        const thumbPts = [
            [thumbBaseX * 0.80, thumbBaseY, 0.012 * S],
            [thumbBaseX + thumbSign * 0.048 * S, thumbBaseY + 0.056 * S, 0.032 * S],
            [thumbBaseX + thumbSign * 0.088 * S, thumbBaseY + 0.118 * S, 0.052 * S],
            [thumbBaseX + thumbSign * 0.102 * S, thumbBaseY + 0.168 * S, 0.064 * S]
        ];
        const thumbMesh = makeMesh(
            `glove_thumb_${tag}`,
            makeTaperedTube(thumbPts, [0.034 * S, 0.031 * S, 0.027 * S, 0.022 * S], 10, 8, { capEnds: true }),
            matGlove
        );
        gloveGrp.add(thumbMesh);

        // Seated cuff support plug when drying stand is disabled
        if (!hasDryingStand) {
            const cuffPlug = makeMesh(
                `glove_tray_mount_${tag}`,
                makeLatheProfile([[0, 0], [L.rCuffBot * 0.72, 0], [L.rCuffBot * 0.66, 0.048 * S], [0, 0.048 * S]], 12),
                matPlinth
            );
            cuffPlug.position.set(0, -0.018 * S, 0);
            gloveGrp.add(cuffPlug);
        }

        // Perched Soap Foam Cluster on Right Glove Cuff/Thumb (asymmetric hero storytelling)
        if (hasFoamBubbles && side > 0) {
            const sudsPositions = [
                [thumbBaseX + thumbSign * 0.035 * S, thumbBaseY + 0.048 * S, 0.042 * S, 0.030 * S],
                [thumbBaseX + thumbSign * 0.010 * S, thumbBaseY + 0.072 * S, 0.048 * S, 0.024 * S],
                [thumbBaseX + thumbSign * 0.056 * S, thumbBaseY + 0.026 * S, 0.036 * S, 0.020 * S]
            ];
            for (let sIdx = 0; sIdx < sudsPositions.length; sIdx++) {
                const [sxP, syP, szP, rSud] = sudsPositions[sIdx];
                const sud = makeMesh(
                    `glove_foam_sud_${sIdx + 1}`,
                    makeSmoothBlob(rSud, { wSeg: 10, hSeg: 8, amp: 0.12, seed: 41 + sIdx * 7 }),
                    matFoam
                );
                sud.position.set(sxP, syP, szP);
                sud.rotation.set((rand() - 0.5) * 0.25, (rand() - 0.5) * 0.25, 0);
                gloveGrp.add(sud);
            }
        }
    }

    // 4. Optional Squeaky-Clean Sparkle Core & Orbiting Soap Bubbles
    if (hasFoamBubbles) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topSparkleY, 0.02 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
        }));
        const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
        starGeo.scale(0.82, 1.38, 0.82);
        const starMesh = makeMesh('clean_sparkle_core', starGeo, matGlow, false);
        starMesh.userData.allowFloat = true;
        corePivot.add(starMesh);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gloveBaseY + L.cuffH + L.palmH * 0.95, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 15, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.6 }
        }));
        const bubbleConfigs = [
            { ang: 0.35, dist: 0.50, yOff: 0.16, rBubble: 0.044 },
            { ang: 1.55, dist: 0.52, yOff: 0.04, rBubble: 0.032 },
            { ang: 2.85, dist: 0.49, yOff: 0.20, rBubble: 0.038 },
            { ang: 4.10, dist: 0.53, yOff: -0.02, rBubble: 0.028 },
            { ang: 5.30, dist: 0.51, yOff: 0.12, rBubble: 0.036 }
        ];
        for (let bIdx = 0; bIdx < bubbleConfigs.length; bIdx++) {
            const cfg = bubbleConfigs[bIdx];
            const bGeo = new THREE.SphereGeometry(cfg.rBubble * S, 12, 10);
            const bMesh = makeMesh(`soap_bubble_${bIdx + 1}`, bGeo, matBubble, false);
            bMesh.position.set(Math.cos(cfg.ang) * cfg.dist * S, cfg.yOff * S, Math.sin(cfg.ang) * cfg.dist * S);
            bMesh.userData.allowFloat = true;
            ringPivot.add(bMesh);
            bGeo.dispose();
        }
    }

    addSocket('label_anchor', animGroup, [0, L.topSparkleY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cleaning_gloves_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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