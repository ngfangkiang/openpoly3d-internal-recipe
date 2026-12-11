// Asset: leather_riding_boots | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted pair of equestrian leather riding boots on an optional walnut showcase plinth.
// Features anatomical calf loft, stitched vamp/toe cap, rear brass zippers, buckles, and optional spurs.

export const meta = {
    id: 'leather_riding_boots',
    name: 'Leather Riding Boots',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display'],
    sceneTags: ['boots', 'leather', 'equestrian', 'footwear', 'ecommerce', 'showcase', 'artisan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_cognac', options: ['saddle_cognac', 'espresso_black', 'oxblood_burgundy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.54, max: 0.88, step: 0.06 },
        hasSpurs: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Saddle Cognac Dressage', values: { colorway: 'saddle_cognac', accentColor: '', shaftHeight: 0.72, hasSpurs: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Paddock Pair', values: { colorway: 'espresso_black', accentColor: '', shaftHeight: 0.54, hasSpurs: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Oxblood Tall', values: { colorway: 'oxblood_burgundy', accentColor: '', shaftHeight: 0.88, hasSpurs: true, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Boutique Display', values: { colorway: 'espresso_black', accentColor: '#FF9E2C', shaftHeight: 0.78, hasSpurs: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Field Boots', values: { colorway: 'saddle_cognac', accentColor: '', shaftHeight: 0.66, hasSpurs: false, hasPedestal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['equestrian_leather_saddle', 'brass_riding_helmet', 'artisan_leather_satchel', 'wooden_boot_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_cognac', 'espresso_black', 'oxblood_burgundy'], 'saddle_cognac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 0.54, 0.88, 0.72);
    const hasSpurs = options.hasSpurs !== undefined ? Boolean(options.hasSpurs) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasSpurs, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saddle_cognac: { leather: '#8C4E27', trimLeather: '#5E3219', lining: '#D6B68C', sole: '#2C221D', brass: '#D4A24C', plinth: '#4A3121', velvet: '#2E2228', glow: '#FF9E2C' },
        espresso_black: { leather: '#2B282A', trimLeather: '#1D1B1E', lining: '#B89B7A', sole: '#18181C', brass: '#C9C0B0', plinth: '#382E29', velvet: '#1F2633', glow: '#FF9E2C' },
        oxblood_burgundy: { leather: '#5E1F28', trimLeather: '#3E1319', lining: '#D9B996', sole: '#241B1D', brass: '#D4A24C', plinth: '#462A22', velvet: '#241C26', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_cognac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.86 * S,
        plinthH: 0.135 * S,
        plinthD: 0.68 * S,
        padH: 0.018 * S,
        bootBaseY: hasPedestal ? (0.135 * S + 0.016 * S) : 0,
        shaftH: shaftHeight * S,
        soleH: 0.026 * S,
        heelH: 0.052 * S,
        bootSepX: 0.175 * S,
        rRowelOuter: 0.026 * S,
        rRowelInner: 0.011 * S,
        rRivet: 0.0085 * S
    });

    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.56, metalness: 0.04, microKind: 'leather', hdrClearcoat: 0.24, hdrClearcoatRoughness: 0.36
    });
    const matTrimLeather = makeMat('mat_boot_trim_leather', 'primary_surface', {
        color: pal.trimLeather, roughness: 0.64, metalness: 0.03, microKind: 'leather'
    });
    const matLining = makeMat('mat_boot_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSole = makeMat('mat_boot_sole', 'secondary_trim', {
        color: pal.sole, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_boot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_cognac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_trim_leather) matByName.mat_boot_trim_leather.color.set(p.trimLeather);
        if (matByName.mat_boot_lining) matByName.mat_boot_lining.color.set(p.lining);
        if (matByName.mat_boot_sole) matByName.mat_boot_sole.color.set(p.sole);
        if (matByName.mat_boot_brass) matByName.mat_boot_brass.color.set(p.brass);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.18);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.35);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const velvetPad = markNamedPart(makeMesh('showcase_velvet_pad', makeRoundedBox(L.plinthW - 0.08 * S, L.padH, L.plinthD - 0.08 * S, 0.014 * S, 2, 2.4), matVelvet));
        velvetPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.002 * S, 0);
        animGroup.add(velvetPad);

        const brassTrim = makeMesh('showcase_plinth_trim', makeRoundedBox(L.plinthW + 0.012 * S, 0.016 * S, L.plinthD + 0.012 * S, 0.018 * S, 2, 2.5), matBrass);
        brassTrim.position.set(0, L.plinthH - 0.024 * S, 0);
        animGroup.add(brassTrim);

        const ledStrip = makeMesh('showcase_led_strip', makeRoundedBox(L.plinthW - 0.04 * S, 0.010 * S, L.plinthD - 0.04 * S, 0.012 * S, 2, 2.4), matGlow, false);
        ledStrip.position.set(0, 0.020 * S, 0);
        animGroup.add(ledStrip);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.41), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.35 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_boot_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1B1410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5E6CC';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('EQUESTRIAN SADDLERY', w * 0.5, h * 0.44, w - 48);
            ctx2d.fillStyle = '#D4A24C';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('FULL-GRAIN CALFSKIN · NO. 08', w * 0.5, h * 0.76, w - 48);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const buildOvalLoop = (yCenter, zCenter, rx, rz, tiltX = 0, segs = 20) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            const px = Math.cos(a) * rx;
            const pz = Math.sin(a) * rz;
            const py = yCenter + pz * Math.sin(tiltX);
            pts.push([px, py, zCenter + pz * Math.cos(tiltX)]);
        }
        return pts;
    };

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const bootConfigs = [
        { side: 'l', sgn: 1, x: L.bootSepX, z: 0.045 * S, rotY: 0.14 },
        { side: 'r', sgn: -1, x: -L.bootSepX, z: -0.045 * S, rotY: -0.18 }
    ];

    for (const cfg of bootConfigs) {
        const { side, sgn } = cfg;
        const bootGroup = markNamedPart(makeGroup(`riding_boot_${side}`));
        bootGroup.position.set(cfg.x, L.bootBaseY, cfg.z);
        bootGroup.rotation.y = cfg.rotY;
        animGroup.add(bootGroup);

        // 1. Outsole, Arch Shank & Stacked Riding Heel (strictly flat at local y = 0)
        const foreSole = makeMesh(`boot_sole_${side}`, makeRoundedBox(0.156 * S, L.soleH, 0.255 * S, 0.048 * S, 2, 2.2), matSole);
        foreSole.position.set(0, L.soleH * 0.5, 0.072 * S);
        const heelBlock = makeMesh(`boot_heel_${side}`, makeRoundedBox(0.136 * S, L.heelH, 0.122 * S, 0.032 * S, 2, 2.3), matSole);
        heelBlock.position.set(0, L.heelH * 0.5, -0.095 * S);
        const archShank = makeMesh(`boot_shank_${side}`, makeRoundedBox(0.106 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, 2.3), matSole);
        archShank.position.set(0, 0.030 * S, -0.026 * S);
        bootGroup.add(foreSole, heelBlock, archShank);

        // Stitched Goodyear Welt Ring around sole perimeter
        const weltPts = [
            [0, 0.030 * S, 0.198 * S],
            [0.072 * S, 0.030 * S, 0.145 * S],
            [0.078 * S, 0.030 * S, 0.045 * S],
            [0.062 * S, 0.044 * S, -0.035 * S],
            [0.068 * S, 0.052 * S, -0.118 * S],
            [0, 0.052 * S, -0.156 * S],
            [-0.068 * S, 0.052 * S, -0.118 * S],
            [-0.062 * S, 0.044 * S, -0.035 * S],
            [-0.078 * S, 0.030 * S, 0.045 * S],
            [-0.072 * S, 0.030 * S, 0.145 * S]
        ];
        const welt = makeMesh(`boot_welt_${side}`, makeTaperedTube(weltPts, 0.0085 * S, 28, 6, { profile: 'd_trim', closed: true, normalHint: [0, 1, 0] }), matTrimLeather);
        bootGroup.add(welt);

        // 2. Sculpted Vamp & Almond Toe Box (Lofted along +Z)
        const vampPath = [
            [0, 0.096 * S, -0.142 * S],
            [0, 0.098 * S, -0.055 * S],
            [0, 0.088 * S, 0.035 * S],
            [0, 0.066 * S, 0.130 * S],
            [0, 0.048 * S, 0.196 * S]
        ];
        const vampStations = [
            { t: 0.00, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.048 * S },
            { t: 0.28, profile: 'circle', scaleX: 0.070 * S, scaleY: 0.056 * S },
            { t: 0.56, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.054 * S },
            { t: 0.84, profile: 'circle', scaleX: 0.070 * S, scaleY: 0.040 * S },
            { t: 1.00, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.024 * S }
        ];
        const vamp = makeMesh(`boot_vamp_${side}`, makeLoftSurface(vampPath, vampStations, { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }), matLeather);
        bootGroup.add(vamp);

        // Stitched Toe Cap Overlay & Reinforced Heel Counter
        const toeCap = makeMesh(`boot_toecap_${side}`, makeLoftSurface(
            [[0, 0.068 * S, 0.105 * S], [0, 0.056 * S, 0.158 * S], [0, 0.048 * S, 0.200 * S]],
            [
                { t: 0.0, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.046 * S },
                { t: 0.6, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.036 * S },
                { t: 1.0, profile: 'circle', scaleX: 0.042 * S, scaleY: 0.022 * S }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        ), matTrimLeather);
        const heelCounter = makeMesh(`boot_counter_${side}`, makeRoundedBox(0.144 * S, 0.105 * S, 0.095 * S, 0.038 * S, 2, 2.3), matTrimLeather);
        heelCounter.position.set(0, 0.098 * S, -0.104 * S);
        bootGroup.add(toeCap, heelCounter);

        // 3. Tall Sculpted Calf Shaft (Lofted along +Y with anatomical calf curve)
        const shaftPath = [
            [0, 0.095 * S, -0.056 * S],
            [0, 0.095 * S + (L.shaftH - 0.095 * S) * 0.25, -0.062 * S],
            [0, 0.095 * S + (L.shaftH - 0.095 * S) * 0.58, -0.072 * S],
            [0, 0.095 * S + (L.shaftH - 0.095 * S) * 0.85, -0.066 * S],
            [0, L.shaftH, -0.060 * S]
        ];
        const shaftStations = [
            { t: 0.00, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.082 * S },
            { t: 0.22, profile: 'circle', scaleX: 0.066 * S, scaleY: 0.078 * S },
            { t: 0.58, profile: 'circle', scaleX: 0.092 * S, scaleY: 0.102 * S },
            { t: 0.86, profile: 'circle', scaleX: 0.096 * S, scaleY: 0.104 * S },
            { t: 1.00, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.106 * S }
        ];
        const shaft = makeMesh(`boot_shaft_${side}`, makeLoftSurface(shaftPath, shaftStations, { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }), matLeather);
        bootGroup.add(shaft);

        // Top Rolled Leather Cuff Collar & Recessed Suede Interior (Top-Down Polish)
        const collarPts = buildOvalLoop(L.shaftH, -0.060 * S, 0.100 * S, 0.108 * S, 0.06, 20);
        const collar = makeMesh(`boot_collar_${side}`, makeTaperedTube(collarPts, 0.015 * S, 24, 8, { profile: 'round', closed: true }), matTrimLeather);
        const interiorCap = makeMesh(`boot_interior_${side}`, makeRoundedBox(0.162 * S, 0.036 * S, 0.176 * S, 0.065 * S, 2, 2.2), matLining);
        interiorCap.position.set(0, L.shaftH - 0.006 * S, -0.060 * S);
        bootGroup.add(collar, interiorCap);

        // Side Leather Pull-Tabs on Top Rim
        for (const pSide of [-1, 1]) {
            const tabPts = [
                [pSide * 0.096 * S, L.shaftH - 0.025 * S, -0.060 * S],
                [pSide * 0.108 * S, L.shaftH + 0.034 * S, -0.060 * S],
                [pSide * 0.088 * S, L.shaftH + 0.038 * S, -0.060 * S],
                [pSide * 0.082 * S, L.shaftH - 0.015 * S, -0.060 * S]
            ];
            const pullTab = makeMesh(`boot_pulltab_${side}_${pSide > 0 ? 'a' : 'b'}`, makeTaperedTube(tabPts, 0.0085 * S, 10, 6, { profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1] }), matTrimLeather);
            bootGroup.add(pullTab);
        }

        // 4. Ankle Harness Strap & Brass Buckle (Outer Lateral Side)
        const ankleY = 0.155 * S;
        const ankleStrapPts = buildOvalLoop(ankleY, -0.056 * S, 0.078 * S, 0.092 * S, -0.08, 18);
        const ankleStrap = makeMesh(`boot_ankle_strap_${side}`, makeTaperedTube(ankleStrapPts, 0.009 * S, 22, 6, { profile: 'strap', aspect: 2.6, closed: true, normalHint: [0, 1, 0] }), matTrimLeather);
        const ankleBuckle = makeMesh(`boot_ankle_buckle_${side}`, makeRoundedBox(0.022 * S, 0.044 * S, 0.048 * S, 0.007 * S, 2, 2.4), matBrass);
        ankleBuckle.position.set(sgn * 0.080 * S, ankleY, -0.048 * S);
        const ankleRivet = makeMesh(`boot_ankle_rivet_${side}`, rivetGeo, matBrass);
        ankleRivet.position.set(sgn * 0.085 * S, ankleY, -0.080 * S);
        bootGroup.add(ankleStrap, ankleBuckle, ankleRivet);

        // 5. Upper Dressage Cuff Strap & Brass Buckle
        const topStrapY = L.shaftH - 0.082 * S;
        const topStrapPts = buildOvalLoop(topStrapY, -0.064 * S, 0.102 * S, 0.110 * S, 0.03, 20);
        const topStrap = makeMesh(`boot_top_strap_${side}`, makeTaperedTube(topStrapPts, 0.0085 * S, 22, 6, { profile: 'strap', aspect: 2.5, closed: true, normalHint: [0, 1, 0] }), matTrimLeather);
        const topBuckle = makeMesh(`boot_top_buckle_${side}`, makeRoundedBox(0.022 * S, 0.042 * S, 0.046 * S, 0.007 * S, 2, 2.4), matBrass);
        topBuckle.position.set(sgn * 0.104 * S, topStrapY, -0.058 * S);
        bootGroup.add(topStrap, topBuckle);

        // 6. Back-3/4 Polish: Full-Length Rear Brass Zipper Track, Pull-Tab & Snap Keeper
        const zipBotY = 0.145 * S;
        const zipTopY = L.shaftH - 0.030 * S;
        const zipPts = [
            [0, zipBotY, -0.146 * S],
            [0, zipBotY + (zipTopY - zipBotY) * 0.35, -0.156 * S],
            [0, zipBotY + (zipTopY - zipBotY) * 0.70, -0.172 * S],
            [0, zipTopY, -0.166 * S]
        ];
        const zipTrack = makeMesh(`boot_zipper_track_${side}`, makeTaperedTube(zipPts, 0.0075 * S, 12, 6, { profile: 'rect', aspect: 1.5, normalHint: [1, 0, 0] }), matBrass);
        const zipPull = makeMesh(`boot_zipper_pull_${side}`, makeRoundedBox(0.016 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.3), matBrass);
        zipPull.position.set(0, zipTopY - 0.024 * S, -0.176 * S);
        zipPull.rotation.x = 0.22;
        const zipKeeper = makeMesh(`boot_zipper_keeper_${side}`, makeRoundedBox(0.044 * S, 0.028 * S, 0.020 * S, 0.006 * S, 2, 2.4), matTrimLeather);
        zipKeeper.position.set(0, zipTopY + 0.012 * S, -0.164 * S);
        const zipSnap = makeMesh(`boot_zipper_snap_${side}`, rivetGeo, matBrass);
        zipSnap.position.set(0, zipTopY + 0.012 * S, -0.175 * S);
        bootGroup.add(zipTrack, zipPull, zipKeeper, zipSnap);

        // 7. Optional Equestrian Brass Spurs & Spinning Rowel Wheel
        if (hasSpurs) {
            const spurY = 0.072 * S;
            const yokePts = [
                [0.074 * S, spurY, -0.068 * S],
                [0.076 * S, spurY, -0.132 * S],
                [0, spurY, -0.162 * S],
                [-0.076 * S, spurY, -0.132 * S],
                [-0.074 * S, spurY, -0.068 * S]
            ];
            const spurYoke = makeMesh(`boot_spur_yoke_${side}`, makeTaperedTube(yokePts, 0.007 * S, 14, 6, { profile: 'rect', aspect: 1.5, normalHint: [0, 1, 0] }), matBrass);
            const spurNeck = makeMesh(`boot_spur_neck_${side}`, makeTaperedTube([[0, spurY, -0.156 * S], [0, spurY + 0.004 * S, -0.212 * S]], [0.009 * S, 0.007 * S], 6, 6), matBrass);
            const spurStrap = makeMesh(`boot_spur_strap_${side}`, makeTaperedTube(
                [[0.074 * S, spurY, -0.068 * S], [0.056 * S, 0.135 * S, 0.010 * S], [0, 0.146 * S, 0.032 * S], [-0.056 * S, 0.135 * S, 0.010 * S], [-0.074 * S, spurY, -0.068 * S]],
                0.006 * S, 14, 6, { profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0] }
            ), matTrimLeather);
            bootGroup.add(spurYoke, spurNeck, spurStrap);

            const rowelPivot = markNamedPart(mountPivotAtLocal(`spur_rowel_${side}_pivot`, bootGroup, [0, spurY + 0.004 * S, -0.222 * S], {
                role: 'vfx_spinner', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
            }));
            const rowelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rRowelOuter, L.rRowelInner, 0.42), 0.009 * S, 0.002 * S, { axis: 'x' }));
            rowelPivot.add(makeMesh(`boot_spur_rowel_${side}`, rowelGeo, matBrass));
        }
    }
    rivetGeo.dispose();

    addSocket('label_anchor', animGroup, [0, L.bootBaseY + L.shaftH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_riding_boots_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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