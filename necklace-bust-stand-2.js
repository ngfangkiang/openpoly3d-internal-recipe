// Asset: necklace_bust_stand | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Boutique jewelry showcase mannequin bust on stepped hardwood plinth with draped layered chains,
// faceted pendant core, brass spec plaque, and articulated rear easel & catch tray.

export const meta = {
    id: 'necklace_bust_stand',
    name: 'Boutique Necklace Bust Stand',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'jewelry_display'],
    sceneTags: ['jewelry', 'necklace', 'bust', 'stand', 'boutique', 'luxury', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'velvet_noir', options: ['velvet_noir', 'ivory_linen', 'emerald_royal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bustTiltDeg: { type: 'number', group: 'proportion', default: 14, min: 6, max: 22, step: 4 },
        chainTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasEaselAndTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Velvet Noir Duo',
            values: { colorway: 'velvet_noir', accentColor: '', bustTiltDeg: 14, chainTiers: 2, hasEaselAndTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Ivory Solitaire',
            values: { colorway: 'ivory_linen', accentColor: '', bustTiltDeg: 10, chainTiers: 1, hasEaselAndTray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Emerald Triple Tier',
            values: { colorway: 'emerald_royal', accentColor: '', bustTiltDeg: 18, chainTiers: 3, hasEaselAndTray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Boutique Spotlight',
            values: { colorway: 'velvet_noir', accentColor: '#00E5FF', bustTiltDeg: 14, chainTiers: 2, hasEaselAndTray: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'High-Tilt Gallery Display',
            values: { colorway: 'ivory_linen', accentColor: '#FF3B6B', bustTiltDeg: 22, chainTiers: 3, hasEaselAndTray: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['velvet_ring_box', 'luxury_watch_winder', 'earring_tree_organizer', 'glass_jewelry_cloche'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['velvet_noir', 'ivory_linen', 'emerald_royal'], 'velvet_noir');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bustTiltDeg = clamp(options.bustTiltDeg, 6, 22, 14);
    const chainTiers = clampInt(options.chainTiers, 1, 3, 2);
    const hasEaselAndTray = options.hasEaselAndTray !== undefined ? Boolean(options.hasEaselAndTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bustTiltDeg, chainTiers, hasEaselAndTray, nightMode, scale: S });

    const PALETTES = {
        velvet_noir: {
            velvet: '#25222C', plinth: '#4A3324', trimDark: '#1A1820',
            brass: '#D4A24C', pearl: '#F6EFE2', gem: '#00E5FF', label: 'ATELIER NOIR · 18K'
        },
        ivory_linen: {
            velvet: '#EDE3D2', plinth: '#8C6038', trimDark: '#5A3A22',
            brass: '#D89B74', pearl: '#FFF9F0', gem: '#FF3B6B', label: 'MAISON LINEN · ROSE'
        },
        emerald_royal: {
            velvet: '#1B4D3E', plinth: '#2C323B', trimDark: '#162822',
            brass: '#E0B354', pearl: '#F4F1E6', gem: '#FF9E2C', label: 'ROYAL CURATOR · 24K'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.velvet_noir;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tiltRad = (bustTiltDeg * Math.PI) / 180;
    const L = strictLayout({
        S,
        footH: 0.026 * S,
        plinthW: 0.66 * S,
        plinthH: 0.115 * S,
        plinthD: 0.56 * S,
        tierW: 0.56 * S,
        tierH: 0.048 * S,
        tierD: 0.46 * S,
        plinthTopY: (0.026 + 0.115 + 0.048) * S,
        colH: 0.21 * S,
        rColBase: 0.088 * S,
        rColNeck: 0.042 * S,
        bustPivotY: (0.026 + 0.115 + 0.048 + 0.195) * S,
        bustPivotZ: 0.02 * S,
        bustH: 0.78 * S,
        bustTiltDeg,
        chainTiers,
        hasEaselAndTray
    });

    const matVelvet = makeMat('mat_bust_velvet', 'primary_surface', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_bust_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matTrimDark = makeMat('mat_bust_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.82, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bust_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matPearl = makeMat('mat_bust_pearl', 'stone_mineral', {
        color: pal.pearl, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.72
    });
    const matGem = makeMat('mat_bust_gem', 'emissive_core', {
        color: gemHex, roughness: 0.08, metalness: 0.18, hdrClearcoat: 0.85,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLed = makeMat('mat_bust_led', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.06,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.12,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.velvet_noir;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bust_velvet) matByName.mat_bust_velvet.color.set(p.velvet);
        if (matByName.mat_bust_plinth) matByName.mat_bust_plinth.color.set(p.plinth);
        if (matByName.mat_bust_trim_dark) matByName.mat_bust_trim_dark.color.set(p.trimDark);
        if (matByName.mat_bust_brass) matByName.mat_bust_brass.color.set(p.brass);
        if (matByName.mat_bust_pearl) matByName.mat_bust_pearl.color.set(p.pearl);
        if (matByName.mat_bust_gem) {
            matByName.mat_bust_gem.color.set(g);
            setDayEmissive(matByName.mat_bust_gem, g, 0.28);
            setNightEmissive(matByName.mat_bust_gem, g, 1.45);
        }
        if (matByName.mat_bust_led) {
            matByName.mat_bust_led.color.set(g);
            setDayEmissive(matByName.mat_bust_led, g, 0.12);
            setNightEmissive(matByName.mat_bust_led, g, 1.35);
        }
    });

    // ---- 1. Stepped Boutique Plinth, Feet, LED Trim & Plaque ----
    const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, 2.55),
        matPlinth
    ));
    plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthBrassBelt = makeMesh(
        'plinth_brass_belt',
        makeRoundedBox(L.plinthW + 0.014 * S, 0.018 * S, L.plinthD + 0.014 * S, 0.008 * S, 2, 2.5),
        matBrass
    );
    plinthBrassBelt.position.set(0, L.footH + L.plinthH - 0.022 * S, 0);
    animGroup.add(plinthBrassBelt);

    const ledStrip = makeMesh(
        'plinth_led_accent',
        makeRoundedBox(L.tierW + 0.016 * S, 0.010 * S, L.tierD + 0.016 * S, 0.004 * S, 2, 2.5),
        matLed,
        false
    );
    ledStrip.position.set(0, L.footH + L.plinthH + 0.005 * S, 0);
    animGroup.add(ledStrip);

    const plinthTier = markNamedPart(makeMesh(
        'showcase_plinth_tier',
        makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.020 * S, 3, 2.5),
        matPlinth
    ));
    plinthTier.position.set(0, L.footH + L.plinthH + L.tierH * 0.5, 0);
    animGroup.add(plinthTier);

    const plinthVelvetPad = makeMesh(
        'plinth_velvet_pad',
        makeRoundedBox(L.tierW - 0.06 * S, 0.014 * S, L.tierD - 0.06 * S, 0.006 * S, 2, 2.4),
        matTrimDark
    );
    plinthVelvetPad.position.set(0, L.plinthTopY + 0.004 * S, 0);
    animGroup.add(plinthVelvetPad);

    const plaqueBezel = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.30 * S, 0.074 * S, 0.032 * S, 0.010 * S, 2, 2.55),
        matBrass
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_bust_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141219';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F8EFE0';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, w * 0.5, h * 0.44, w - 56);
        ctx2d.fillStyle = gemHex;
        ctx2d.fillRect(w * 0.28, h * 0.72, w * 0.44, 6);
    }, {
        width: 512, height: 144,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.255 * S, 0.054 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. Turned Brass Pedestal Column ----
    const colProfile = [
        [0, 0],
        [L.rColBase * 1.15, 0],
        [L.rColBase * 1.15, 0.024 * S],
        [L.rColBase * 0.92, 0.044 * S],
        [L.rColNeck * 1.28, 0.075 * S],
        [L.rColNeck * 0.96, 0.125 * S],
        [L.rColNeck * 1.32, 0.155 * S],
        [L.rColNeck * 1.05, 0.182 * S],
        [L.rColBase * 0.84, L.colH],
        [0, L.colH]
    ];
    const pedestalCol = markNamedPart(makeMesh(
        'pedestal_column',
        makeLatheProfile(colProfile, lodSeg(22, 14)),
        matBrass
    ));
    pedestalCol.position.set(0, L.plinthTopY - 0.010 * S, L.bustPivotZ);
    animGroup.add(pedestalCol);

    // ---- 3. Sculpted Mannequin Bust (Zeroed Pivot + Tilt Offset) ----
    const bustPivot = markNamedPart(mountPivotAtLocal('bust_pivot', animGroup, [0, L.bustPivotY, L.bustPivotZ], {
        role: 'tilt_cradle', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 8] }
    }));
    const bustOffset = makeOffsetGroup(bustPivot, 'bust_offset', { rot: [-tiltRad, 0, 0] });

    const bustStationsSpec = [
        { u: 0.00, rx: 0.128 * S, rz: 0.082 * S, zc: 0.000 * S },
        { u: 0.22, rx: 0.215 * S, rz: 0.114 * S, zc: 0.016 * S },
        { u: 0.46, rx: 0.295 * S, rz: 0.124 * S, zc: 0.022 * S },
        { u: 0.62, rx: 0.225 * S, rz: 0.104 * S, zc: 0.014 * S },
        { u: 0.72, rx: 0.098 * S, rz: 0.086 * S, zc: 0.002 * S },
        { u: 0.88, rx: 0.078 * S, rz: 0.076 * S, zc: -0.006 * S },
        { u: 1.00, rx: 0.086 * S, rz: 0.082 * S, zc: -0.008 * S }
    ];

    const evalBustSlice = (uRaw) => {
        const u = Math.max(0, Math.min(1, uRaw));
        for (let i = 0; i < bustStationsSpec.length - 1; i++) {
            const a = bustStationsSpec[i];
            const b = bustStationsSpec[i + 1];
            if (u <= b.u || i === bustStationsSpec.length - 2) {
                const span = Math.max(1e-5, b.u - a.u);
                const f = (u - a.u) / span;
                return {
                    y: u * L.bustH,
                    rx: a.rx + (b.rx - a.rx) * f,
                    rz: a.rz + (b.rz - a.rz) * f,
                    zc: a.zc + (b.zc - a.zc) * f
                };
            }
        }
        const last = bustStationsSpec[bustStationsSpec.length - 1];
        return { y: L.bustH, rx: last.rx, rz: last.rz, zc: last.zc };
    };

    const evalBustSurface = (u, azRad, offset = 0) => {
        const sl = evalBustSlice(u);
        return [
            (sl.rx + offset) * Math.sin(azRad),
            sl.y,
            sl.zc + (sl.rz + offset) * Math.cos(azRad)
        ];
    };

    const bustPath = bustStationsSpec.map((st) => [0, st.u * L.bustH, st.zc]);
    const bustLoftStations = bustStationsSpec.map((st) => ({
        t: st.u, profile: 'circle', scaleX: st.rx, scaleY: st.rz
    }));
    const bustMesh = markNamedPart(makeMesh(
        'velvet_mannequin_bust',
        makeLoftSurface(bustPath, bustLoftStations, {
            tubularSeg: lodSeg(24, 14),
            radialSeg: lodSeg(24, 14),
            normalHint: [1, 0, 0],
            binormalHint: [0, 0, 1],
            smoothStep: false,
            smoothCapNormals: true
        }),
        matVelvet
    ));
    bustOffset.add(bustMesh);

    const cradleCup = makeMesh(
        'bust_lower_cradle_cup',
        makeLatheProfile([
            [0, -0.022 * S],
            [0.088 * S, -0.022 * S],
            [0.132 * S, 0.010 * S],
            [0.144 * S, 0.036 * S],
            [0.120 * S, 0.042 * S],
            [0, 0.042 * S]
        ], lodSeg(20, 12)),
        matBrass
    );
    bustOffset.add(cradleCup);

    const neckTopCap = markNamedPart(makeMesh(
        'bust_neck_finial_cap',
        makeLatheProfile([
            [0, -0.012 * S],
            [0.088 * S, -0.012 * S],
            [0.094 * S, 0.008 * S],
            [0.072 * S, 0.028 * S],
            [0.028 * S, 0.044 * S],
            [0, 0.052 * S]
        ], lodSeg(20, 12)),
        matBrass
    ));
    const topSlice = evalBustSlice(1.0);
    neckTopCap.position.set(0, L.bustH - 0.004 * S, topSlice.zc);
    bustOffset.add(neckTopCap);

    // Rear Spine Plate & Back Clasp Hooks (Back 3/4 Polish)
    const backMidPt = evalBustSurface(0.50, Math.PI, -0.004 * S);
    const spinePlate = markNamedPart(makeMesh(
        'bust_rear_spine_plate',
        makeRoundedBox(0.115 * S, 0.28 * S, 0.026 * S, 0.008 * S, 2, 2.5),
        matBrass
    ));
    spinePlate.position.set(0, backMidPt[1], backMidPt[2] - 0.006 * S);
    bustOffset.add(spinePlate);

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sy of [-1, 1]) {
        const rivet = makeMesh(`rear_spine_rivet_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrimDark);
        rivet.position.set(0, backMidPt[1] + sy * 0.105 * S, backMidPt[2] - 0.018 * S);
        bustOffset.add(rivet);
    }
    rivetGeo.dispose();

    const hookGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.028 * S, 0.006 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const hookPt = evalBustSurface(0.76, Math.PI + sx * 0.32, 0.002 * S);
        const hook = makeMesh(`rear_chain_hook_${sx > 0 ? 'l' : 'r'}`, hookGeo, matBrass);
        hook.position.set(hookPt[0], hookPt[1], hookPt[2] - 0.006 * S);
        bustOffset.add(hook);
    }
    hookGeo.dispose();

    // ---- 4. Draped Layered Necklace Chains, Pearls & Faceted Hero Pendant ----
    const buildDrapedChainPts = (uBack, uFront, rOffset, count = 28) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const az = -Math.PI + (i / count) * Math.PI * 2;
            const frontWeight = 0.5 * (1 + Math.cos(az));
            const u = uBack + (uFront - uBack) * Math.pow(frontWeight, 1.35);
            pts.push(evalBustSurface(u, az, rOffset));
        }
        return pts;
    };

    // Tier 1 (Always Present): Signature Solitaire Chain + Faceted Hero Gem Pendant
    const rChainMain = 0.0085 * S;
    const chain1Pts = buildDrapedChainPts(0.79, 0.44, rChainMain * 0.85, 28);
    const chain1Mesh = markNamedPart(makeMesh(
        'necklace_chain_primary',
        makeTaperedTube(chain1Pts, rChainMain, lodSeg(28, 18), 8, { closed: true }),
        matBrass
    ));
    bustOffset.add(chain1Mesh);

    const pendantPt = evalBustSurface(0.42, 0, 0.018 * S);
    const pendantBezel = markNamedPart(makeMesh(
        'pendant_gold_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.108 * S, 0.028 * S, 0.022 * S, 2, 2.4)),
        matBrass
    ));
    pendantBezel.position.set(pendantPt[0], pendantPt[1], pendantPt[2]);
    bustOffset.add(pendantBezel);

    const pendantBail = makeMesh(
        'pendant_bail_loop',
        makeRoundedBox(0.024 * S, 0.036 * S, 0.022 * S, 0.007 * S, 2, 2.4),
        matBrass
    );
    pendantBail.position.set(pendantPt[0], pendantPt[1] + 0.062 * S, pendantPt[2] - 0.004 * S);
    bustOffset.add(pendantBail);

    const prongGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const prong = makeMesh(`pendant_prong_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, prongGeo, matBrass);
            prong.position.set(pendantPt[0] + sx * 0.028 * S, pendantPt[1] + sy * 0.036 * S, pendantPt[2] + 0.014 * S);
            bustOffset.add(prong);
        }
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bustOffset, [pendantPt[0], pendantPt[1], pendantPt[2] + 0.014 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    heroGemGeo.scale(0.85, 1.18, 0.58);
    corePivot.add(makeMesh('pendant_hero_gem', heroGemGeo, matGem, false));

    // Rear Necklace Clasp & Extension Tag
    const claspPt = evalBustSurface(0.79, Math.PI, 0.012 * S);
    const rearClasp = makeMesh(
        'necklace_rear_clasp',
        makeRoundedBox(0.028 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    rearClasp.position.set(claspPt[0], claspPt[1], claspPt[2]);
    bustOffset.add(rearClasp);

    // Tier 2: Choker Chain + 7 Sculpted Satin Pearls
    if (chainTiers >= 2) {
        const rChainChoker = 0.0068 * S;
        const chain2Pts = buildDrapedChainPts(0.84, 0.63, rChainChoker * 0.90, 26);
        const chain2Mesh = markNamedPart(makeMesh(
            'necklace_chain_choker',
            makeTaperedTube(chain2Pts, rChainChoker, lodSeg(26, 16), 8, { closed: true }),
            matBrass
        ));
        bustOffset.add(chain2Mesh);

        const rPearl = 0.0155 * S;
        const pearlGeo = new THREE.SphereGeometry(rPearl, 10, 8);
        for (let i = -3; i <= 3; i++) {
            const az = i * 0.24;
            const fw = 0.5 * (1 + Math.cos(az));
            const u = 0.84 + (0.63 - 0.84) * Math.pow(fw, 1.35);
            const pt = evalBustSurface(u, az, rPearl * 0.82);
            const pearl = makeMesh(`choker_pearl_${i + 4}`, pearlGeo, matPearl);
            pearl.position.set(pt[0], pt[1], pt[2]);
            bustOffset.add(pearl);
        }
        pearlGeo.dispose();
    }

    // Tier 3: Grand Opera Chain + 3 Teardrop Gem Charms
    if (chainTiers >= 3) {
        const rChainOpera = 0.0072 * S;
        const chain3Pts = buildDrapedChainPts(0.75, 0.26, rChainOpera * 0.92, 30);
        const chain3Mesh = markNamedPart(makeMesh(
            'necklace_chain_opera',
            makeTaperedTube(chain3Pts, rChainOpera, lodSeg(30, 18), 8, { closed: true }),
            matBrass
        ));
        bustOffset.add(chain3Mesh);

        const charmBezelGeo = makeRoundedBox(0.036 * S, 0.048 * S, 0.018 * S, 0.010 * S, 2, 2.4);
        const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        charmGemGeo.scale(0.85, 1.18, 0.60);
        for (const [idx, az] of [-0.46, 0, 0.46].entries()) {
            const fw = 0.5 * (1 + Math.cos(az));
            const u = 0.75 + (0.26 - 0.75) * Math.pow(fw, 1.35);
            const pt = evalBustSurface(u, az, 0.014 * S);
            const cBezel = makeMesh(`opera_charm_bezel_${idx + 1}`, charmBezelGeo, matBrass);
            cBezel.position.set(pt[0], pt[1] - 0.014 * S, pt[2]);
            cBezel.rotation.y = az * 0.65;
            const cGem = makeMesh(`opera_charm_gem_${idx + 1}`, charmGemGeo, matGem, false);
            cGem.position.set(pt[0], pt[1] - 0.014 * S, pt[2] + 0.008 * S * Math.cos(az * 0.65));
            bustOffset.add(cBezel, cGem);
        }
        charmBezelGeo.dispose();
        charmGemGeo.dispose();
    }

    // ---- 5. Optional Rear Brass Easel Struts & Front Recessed Catch Tray ----
    if (hasEaselAndTray) {
        const localTopY = backMidPt[1] + 0.05 * S;
        const localTopZ = backMidPt[2] - 0.010 * S;
        const worldTopY = L.bustPivotY + localTopY * Math.cos(tiltRad) + localTopZ * Math.sin(tiltRad);
        const worldTopZ = L.bustPivotZ - localTopY * Math.sin(tiltRad) + localTopZ * Math.cos(tiltRad);
        const plinthRearZ = -L.tierD * 0.36;

        const rearCleat = markNamedPart(makeMesh(
            'easel_rear_stop_cleat',
            makeRoundedBox(0.22 * S, 0.026 * S, 0.044 * S, 0.008 * S, 2, 2.5),
            matBrass
        ));
        rearCleat.position.set(0, L.plinthTopY + 0.012 * S, plinthRearZ);
        animGroup.add(rearCleat);

        for (const sx of [-1, 1]) {
            const strut = makeStrutBetween(
                `easel_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.038 * S, worldTopY, worldTopZ],
                [sx * 0.082 * S, L.plinthTopY + 0.012 * S, plinthRearZ],
                [0.011 * S, 0.013 * S],
                matBrass,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            markNamedPart(strut);
        }

        const trayOuter = markNamedPart(makeMesh(
            'front_jewelry_catch_tray',
            makeRecessedPanel(0.24 * S, 0.024 * S, 0.115 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
            matBrass
        ));
        trayOuter.position.set(0, L.plinthTopY + 0.018 * S, L.tierD * 0.31);
        animGroup.add(trayOuter);

        const rRing = 0.020 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.0055 * S, 8, 18);
        for (const [idx, rx] of [-0.045 * S, 0.015 * S].entries()) {
            const ring = makeMesh(`tray_display_ring_${idx + 1}`, ringGeo, matBrass);
            ring.position.set(rx, L.plinthTopY + 0.019 * S, L.tierD * 0.31 + (idx === 0 ? 0.004 * S : -0.006 * S));
            ring.rotation.set(Math.PI * 0.5 - 0.18 * (idx + 1), 0, idx * 0.5);
            animGroup.add(ring);
        }
        ringGeo.dispose();

        const studEarringGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const [idx, dz] of [-0.016 * S, 0.016 * S].entries()) {
            const stud = makeMesh(`tray_stud_earring_${idx + 1}`, studEarringGeo, matPearl);
            stud.position.set(0.068 * S, L.plinthTopY + 0.018 * S, L.tierD * 0.31 + dz);
            animGroup.add(stud);
        }
        studEarringGeo.dispose();
    }

    // ---- 6. Sockets & Colliders ----
    const topWorldY = L.bustPivotY + (L.bustH + 0.06 * S) * Math.cos(tiltRad);
    addSocket('label_anchor', animGroup, [0, topWorldY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pendant_slot', bustOffset, [pendantPt[0], pendantPt[1], pendantPt[2] + 0.016 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_necklace_bust_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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