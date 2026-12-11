// Asset: minion_spawn_portal | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi octagonal summoning dais + twin tapered runic archway + counter-rotating arcane portal rings + floating keystone core
// Asymmetry: Left tattered faction war-banner mast + right mana-crystal cluster & rear accumulator manifold

export const meta = {
    id: 'minion_spawn_portal',
    name: 'Minion Spawn Portal',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.6,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['minion_spawner', 'rotary_portal_rings', 'night_emissive_runes', 'equippable_sockets'],
    sceneTags: ['portal', 'spawner', 'minion', 'tower_defense', 'arcane', 'gate', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'void_amethyst',
            options: ['void_amethyst', 'fel_emerald', 'abyssal_ember']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        portalWidth: {
            type: 'number',
            group: 'proportion',
            default: 2.6,
            min: 2.2,
            max: 3.0,
            step: 0.2
        },
        ringTiers: {
            type: 'number',
            group: 'structure',
            default: 2,
            min: 1,
            max: 3,
            step: 1
        },
        hasBannerAndCrystals: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.15,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Void Amethyst Portal',
            values: {
                colorway: 'void_amethyst',
                accentColor: '',
                portalWidth: 2.6,
                ringTiers: 2,
                hasBannerAndCrystals: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Scout Rift Gate',
            values: {
                colorway: 'void_amethyst',
                accentColor: '',
                portalWidth: 2.2,
                ringTiers: 1,
                hasBannerAndCrystals: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Overlord Siege Nexus',
            values: {
                colorway: 'abyssal_ember',
                accentColor: '',
                portalWidth: 3.0,
                ringTiers: 3,
                hasBannerAndCrystals: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Midnight Wave Surge',
            values: {
                colorway: 'fel_emerald',
                accentColor: '#39FF88',
                portalWidth: 2.6,
                ringTiers: 3,
                hasBannerAndCrystals: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Bare Obsidian Arch',
            values: {
                colorway: 'abyssal_ember',
                accentColor: '#FF6B2B',
                portalWidth: 2.8,
                ringTiers: 2,
                hasBannerAndCrystals: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'arcane_defense_tower',
        'goblin_raider_minion',
        'wave_waypoint_beacon',
        'fortified_lane_barricade'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
        bakeConvexEdgeHighlight, makeStrutBetween,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerJoint, registerMaterialEffect, registerStyleUpdater,
        markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['void_amethyst', 'fel_emerald', 'abyssal_ember'], 'void_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalWidth = clamp(options.portalWidth, 2.2, 3.0, 2.6);
    const ringTiers = clampInt(options.ringTiers, 1, 3, 2);
    const hasBannerAndCrystals = options.hasBannerAndCrystals !== undefined ? Boolean(options.hasBannerAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        portalWidth,
        ringTiers,
        hasBannerAndCrystals,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        void_amethyst: {
            stone: '#626878',
            stoneDark: '#444956',
            iron: '#363C47',
            brass: '#D4A24C',
            banner: '#6A2E7A',
            glow: '#B84CFF',
            halo: '#6E2EFF',
            ramp: ['#FFFFFF', '#E8B8FF', '#9B30FF', '#2B0859']
        },
        fel_emerald: {
            stone: '#5E6866',
            stoneDark: '#3E4745',
            iron: '#343B3E',
            brass: '#C9A24B',
            banner: '#236B4A',
            glow: '#39FF88',
            halo: '#00C875',
            ramp: ['#FFFFFF', '#B8FFD6', '#18E074', '#083D24']
        },
        abyssal_ember: {
            stone: '#5C565A',
            stoneDark: '#3D373B',
            iron: '#35373E',
            brass: '#D99B43',
            banner: '#8F2D34',
            glow: '#FF6B2B',
            halo: '#E02438',
            ramp: ['#FFFFFF', '#FFE07A', '#FF5E1A', '#5E0B14']
        }
    };

    const pal = PALETTES[colorway] || PALETTES.void_amethyst;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness || 2.42, 2.2, 2.6, 2.42);
    const wallTaper = clamp(roleProfile.wallTaper || 0.90, 0.86, 0.94, 0.90);

    const openW = portalWidth * S;
    const pillarW = 0.72 * S;
    const pillarD = 0.84 * S;
    const pillarH = 2.95 * S;
    const plinthH = 0.24 * S;
    const daisH = 0.16 * S;
    const daisTopY = plinthH + daisH - 0.02 * S;
    const pillarSpanX = openW * 0.5 + pillarW * 0.44;
    const plinthHalfW = pillarSpanX + pillarW * 0.5 + 0.62 * S;
    const plinthHalfD = 1.65 * S;
    const rOuterRing = Math.min(openW * 0.45, 1.18 * S);
    const rInnerRing = rOuterRing * 0.78;
    const portalY = daisTopY + rOuterRing + 0.34 * S;
    const archTopY = daisTopY + pillarH + 0.78 * S;

    const L = strictLayout({
        S,
        openW,
        pillarW,
        pillarD,
        pillarH,
        plinthH,
        daisH,
        daisTopY,
        pillarSpanX,
        plinthHalfW,
        plinthHalfD,
        rOuterRing,
        rInnerRing,
        rCore: rOuterRing * 0.62,
        portalY,
        archTopY,
        ringTiers,
        hasBannerAndCrystals
    });

    const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_portal_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.90,
        metalness: 0.04,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_portal_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_portal_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_portal_banner', 'cloth_accent', {
        color: pal.banner,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth_fold',
        side: THREE.DoubleSide
    });
    const matWood = makeMat('mat_portal_wood', 'wood_natural', {
        color: '#5E3D22',
        roughness: 0.74,
        metalness: 0.03
    });

    const texGlyphBand = makeVfxAlphaGradient('arcane_glyph_band', {
        size: 256,
        wrap: 'repeat',
        steps: 4,
        colorRamp: pal.ramp
    });
    const texSwirlCore = makeVfxAlphaGradient('rune_ring', {
        size: 256,
        wrap: 'clamp',
        steps: 4,
        colorRamp: pal.ramp
    });

    const matCore = makeMat('mat_portal_core', 'emissive_core', {
        color: glowHex,
        map: texSwirlCore,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.75 : 0.85,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.85,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matHalo = makeMat('mat_portal_halo', 'emissive_core', {
        color: pal.halo,
        roughness: 0.12,
        metalness: 0.04,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.55,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matRuneRing = makeMat('mat_portal_rune', 'emissive_core', {
        color: glowHex,
        map: texGlyphBand,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.16,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.75,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_portal_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerMaterialEffect(matRuneRing, {
        scrollUV: [0.35, 0],
        pulseHz: 1.6,
        pulseAmpRange: [0.75, 1.3]
    });
    registerMaterialEffect(matCore, {
        pulseHz: 1.2,
        pulseAmpRange: [0.8, 1.25]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.void_amethyst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
        if (matByName.mat_portal_stone_dark) matByName.mat_portal_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_portal_iron) matByName.mat_portal_iron.color.set(p.iron);
        if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
        if (matByName.mat_portal_banner) matByName.mat_portal_banner.color.set(p.banner);
        if (matByName.mat_portal_core) {
            matByName.mat_portal_core.color.set(g);
            setDayEmissive(matByName.mat_portal_core, g, 0.85);
            setNightEmissive(matByName.mat_portal_core, g, 1.75);
        }
        if (matByName.mat_portal_halo) {
            matByName.mat_portal_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_portal_halo, g, 0.55);
            setNightEmissive(matByName.mat_portal_halo, g, 1.35);
        }
        if (matByName.mat_portal_rune) {
            matByName.mat_portal_rune.color.set(g);
            setDayEmissive(matByName.mat_portal_rune, g, 0.75);
            setNightEmissive(matByName.mat_portal_rune, g, 1.65);
        }
        if (matByName.mat_portal_crystal) {
            matByName.mat_portal_crystal.color.set(g);
            setDayEmissive(matByName.mat_portal_crystal, g, 0.45);
            setNightEmissive(matByName.mat_portal_crystal, g, 1.55);
        }
    });

    // 1. Stepped Octagonal Stone Plinth & Spawn Approach Ramp
    const octPts = (hw, hd, cut) => [
        [-hw + cut, -hd],
        [hw - cut, -hd],
        [hw, -hd + cut],
        [hw, hd - cut],
        [hw - cut, hd],
        [-hw + cut, hd],
        [-hw, hd - cut],
        [-hw, -hd + cut]
    ];

    const plinthGeo = makeBeveledExtrude(
        octPts(L.plinthHalfW, L.plinthHalfD, 0.52 * S),
        L.plinthH,
        0.04 * S,
        { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 }
    );
    const plinthMesh = markNamedPart(makeMesh('portal_plinth_base', plinthGeo, matStoneDark));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const daisGeo = makeBeveledExtrude(
        octPts(L.plinthHalfW - 0.24 * S, L.plinthHalfD - 0.22 * S, 0.44 * S),
        L.daisH,
        0.03 * S,
        { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }
    );
    const daisMesh = markNamedPart(makeMesh('portal_upper_dais', daisGeo, matStone));
    daisMesh.position.set(0, L.plinthH + L.daisH * 0.5 - 0.02 * S, 0);
    animGroup.add(daisMesh);

    const stepLower = makeMesh(
        'spawn_step_lower',
        makeRoundedBox(L.openW * 0.88, 0.14 * S, 0.42 * S, 0.03 * S, 2, smooth),
        matStoneDark
    );
    stepLower.position.set(0, 0.07 * S, L.plinthHalfD + 0.14 * S);
    const stepUpper = makeMesh(
        'spawn_step_upper',
        makeRoundedBox(L.openW * 0.74, 0.14 * S, 0.34 * S, 0.03 * S, 2, smooth),
        matStone
    );
    stepUpper.position.set(0, 0.22 * S, L.plinthHalfD - 0.08 * S);
    animGroup.add(stepLower, stepUpper);

    const padDiscGeo = makeLatheProfile(
        [
            [0, 0],
            [L.rOuterRing * 0.86, 0],
            [L.rOuterRing * 0.88, 0.025 * S],
            [L.rOuterRing * 0.80, 0.05 * S],
            [0, 0.05 * S]
        ],
        lodSeg(24, 16)
    );
    const padDisc = markNamedPart(makeMesh('summoning_floor_pad', padDiscGeo, matStoneDark));
    padDisc.position.set(0, L.daisTopY - 0.008 * S, 0.22 * S);
    animGroup.add(padDisc);

    const floorRuneMat = makeCanvasDecal('mat_summon_floor_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.fillStyle = '#1D202A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#E6C26B';
        ctx2d.lineWidth = w * 0.016;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.018;
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2;
            const a1 = ((i + 2) / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a0) * r * 0.66, cy + Math.sin(a0) * r * 0.66);
            ctx2d.lineTo(cx + Math.cos(a1) * r * 0.66, cy + Math.sin(a1) * r * 0.66);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFFFFF';
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * r * 0.78, cy + Math.sin(a) * r * 0.78, w * 0.015, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const padDiam = L.rOuterRing * 1.44;
    mountSurfaceDecal('summoning_floor_rune_decal', padDisc, floorRuneMat, [padDiam, padDiam], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 2. Twin Tapered Runic Pillars, Iron Bands, Rivets & Rear Buttresses
    const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.18 * S, 0.34 * S, L.pillarD + 0.18 * S, 0.04 * S, 2, smooth));
    const pillarShaftGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.055 * S, 2, smooth, wallTaper);
    const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.16 * S, 0.24 * S, L.pillarD + 0.16 * S, 0.04 * S, 2, smooth));
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.08 * S, 0.14 * S, L.pillarD + 0.08 * S, 0.025 * S, 1, 2.55));
    const rivetGeo = new THREE.SphereGeometry(0.036 * S, 6, 5);
    const buttressGeo = makeRoundedBox(0.32 * S, 1.38 * S, 0.56 * S, 0.04 * S, 2, smooth, 0.76);
    const runePlateGeo = makeRecessedPanel(0.34 * S, 0.62 * S, 0.10 * S, 0.055 * S, 0.055 * S, 0.015 * S);
    const runeBarGeo = makeRoundedBox(0.14 * S, 0.42 * S, 0.04 * S, 0.012 * S, 1, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const px = sgn * L.pillarSpanX;

        const pBase = makeMesh(`pillar_plinth_${side}`, pillarBaseGeo, matStoneDark);
        pBase.position.set(px, L.daisTopY + 0.16 * S, 0);

        const pShaft = markNamedPart(makeMesh(`portal_pillar_${side}`, pillarShaftGeo, matStone));
        pShaft.position.set(px, L.daisTopY + L.pillarH * 0.5, 0);

        const pCap = makeMesh(`pillar_capital_${side}`, pillarCapGeo, matStoneDark);
        pCap.position.set(px, L.daisTopY + L.pillarH + 0.06 * S, 0);
        animGroup.add(pBase, pShaft, pCap);

        for (const [bi, fracY] of [0.24, 0.76].entries()) {
            const by = L.daisTopY + L.pillarH * fracY;
            const taperAtBand = 1 - (1 - wallTaper) * fracY;
            const band = makeMesh(`pillar_band_${side}_${bi + 1}`, bandGeo, matIron);
            band.position.set(px, by, 0);
            band.scale.set(taperAtBand, 1, taperAtBand);
            animGroup.add(band);

            for (const dz of [-1, 1]) {
                const riv = makeMesh(`pillar_rivet_${side}_${bi + 1}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
                riv.position.set(
                    px,
                    by,
                    dz * ((L.pillarD + 0.08 * S) * 0.5 * taperAtBand + 0.012 * S)
                );
                animGroup.add(riv);
            }
        }

        const midY = L.daisTopY + L.pillarH * 0.50;
        const taperMid = 1 - (1 - wallTaper) * 0.50;
        const rPlate = makeMesh(`pillar_rune_recess_${side}`, runePlateGeo, matIron);
        rPlate.position.set(px, midY, L.pillarD * 0.5 * taperMid + 0.025 * S);
        const rGlow = makeMesh(`pillar_rune_core_${side}`, runeBarGeo, matCrystal, false);
        rGlow.position.set(px, midY, L.pillarD * 0.5 * taperMid + 0.042 * S);
        animGroup.add(rPlate, rGlow);

        const rearButtress = makeMesh(`pillar_rear_buttress_${side}`, buttressGeo, matStoneDark);
        rearButtress.position.set(px, L.daisTopY + 0.68 * S, -(L.pillarD * 0.5 + 0.16 * S));
        animGroup.add(rearButtress);
    }

    pillarBaseGeo.dispose();
    pillarShaftGeo.dispose();
    pillarCapGeo.dispose();
    bandGeo.dispose();
    rivetGeo.dispose();
    buttressGeo.dispose();
    runePlateGeo.dispose();
    runeBarGeo.dispose();

    // 3. Monumental Curved Stone Archway & Crown Keystone Housing
    const archPts = [];
    const archSegs = 12;
    const archSpanX = L.pillarSpanX;
    const archBaseY = L.daisTopY + L.pillarH - 0.05 * S;
    const archRiseY = 0.72 * S;
    for (let i = 0; i <= archSegs; i++) {
        const u = i / archSegs;
        const ang = Math.PI * (1 - u);
        archPts.push([
            Math.cos(ang) * archSpanX,
            archBaseY + Math.sin(ang) * archRiseY,
            0
        ]);
    }
    const archGeo = makeTaperedTube(
        archPts,
        archPts.map((_, i) => {
            const u = i / archSegs;
            return (0.28 + 0.08 * Math.sin(u * Math.PI)) * S;
        }),
        {
            profile: 'rect',
            aspect: 1.15,
            tubularSeg: lodSeg(24, 14),
            radialSeg: 8,
            normalHint: [0, 0, 1]
        }
    );
    const archMesh = markNamedPart(makeMesh('portal_stone_arch', archGeo, matStone));
    animGroup.add(archMesh);

    const keystoneSocket = markNamedPart(makeMesh(
        'portal_keystone_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.64 * S, 0.76 * S, 0.06 * S, 2, smooth, 1.12)),
        matStoneDark
    ));
    keystoneSocket.position.set(0, L.archTopY - 0.10 * S, 0);
    animGroup.add(keystoneSocket);

    const ironCollar = makeMesh(
        'keystone_iron_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.16 * S, 0.84 * S, 0.03 * S, 2, 2.5)),
        matIron
    );
    ironCollar.position.set(0, L.archTopY + 0.16 * S, 0);
    animGroup.add(ironCollar);

    const prongGeo = makeRoundedBox(0.09 * S, 0.42 * S, 0.12 * S, 0.02 * S, 1, 2.4, 0.65);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const prong = makeMesh(`keystone_prong_${i + 1}`, prongGeo, matBrass);
        prong.position.set(
            Math.cos(ang) * 0.28 * S,
            L.archTopY + 0.36 * S,
            Math.sin(ang) * 0.28 * S
        );
        prong.rotation.y = -ang;
        prong.rotation.z = -0.22;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    // Floating Keystone Crystal on Prismatic Slide + Energy Core Pivot
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, L.archTopY + 0.64 * S, 0], {
        role: 'vfx_spinner',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.06 * S, bobHz: 0.85 }
    });
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y' }
    });

    const crownCrystalGeo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeLatheProfile(
                [
                    [0, -0.34 * S],
                    [0.19 * S, -0.04 * S],
                    [0.16 * S, 0.14 * S],
                    [0, 0.38 * S]
                ],
                6
            )
        )
    );
    const crownCrystal = markNamedPart(makeMesh('keystone_mana_crystal', crownCrystalGeo, matCrystal));
    crownCrystal.userData.allowFloat = true;
    corePivot.add(crownCrystal);

    // 4. Counter-Rotating Arcane Portal Rings & Volumetric Rift Core
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });

    const outerPts = [];
    const ringSegs = lodSeg(32, 20);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        outerPts.push([Math.cos(a) * L.rOuterRing, Math.sin(a) * L.rOuterRing, 0]);
    }
    const outerRingGeo = makeTaperedTube(outerPts, 0.075 * S, {
        closed: true,
        profile: 'rect',
        aspect: 1.35,
        tubularSeg: ringSegs,
        radialSeg: 6,
        normalHint: [0, 0, 1]
    });
    const outerRingMesh = markNamedPart(makeMesh('portal_outer_iron_ring', outerRingGeo, matIron));
    ringOuterPivot.add(outerRingMesh);

    const toothCount = L.ringTiers >= 3 ? 12 : 8;
    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.19 * S, 0.12 * S, 0.02 * S, 1, 2.4, 0.72));
    for (let i = 0; i < toothCount; i++) {
        const a = (i / toothCount) * Math.PI * 2;
        const tooth = makeMesh(`outer_ring_tooth_${i + 1}`, toothGeo, i % 2 === 0 ? matBrass : matStoneDark);
        tooth.position.set(
            Math.cos(a) * (L.rOuterRing + 0.085 * S),
            Math.sin(a) * (L.rOuterRing + 0.085 * S),
            0
        );
        tooth.rotation.z = a - Math.PI * 0.5;
        ringOuterPivot.add(tooth);
    }
    toothGeo.dispose();

    const ringInnerPivot = mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z' }
    });

    if (L.ringTiers >= 2) {
        const runeBandGeo = new THREE.RingGeometry(L.rInnerRing * 0.80, L.rInnerRing * 1.03, lodSeg(32, 20), 1);
        const runeBandMesh = markNamedPart(makeMesh('portal_inner_rune_ring', runeBandGeo, matRuneRing, false));
        runeBandMesh.userData.allowFloat = true;
        ringInnerPivot.add(runeBandMesh);
    }

    const shardCount = L.ringTiers >= 3 ? 6 : (L.ringTiers === 2 ? 4 : 2);
    const shardGeo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeLatheProfile(
                [
                    [0, -0.14 * S],
                    [0.075 * S, 0],
                    [0, 0.16 * S]
                ],
                5
            )
        )
    );
    for (let i = 0; i < shardCount; i++) {
        const a = (i / shardCount) * Math.PI * 2 + 0.28;
        const rOrbit = L.rInnerRing * 0.92;
        const shard = makeMesh(`orbit_rune_shard_${i + 1}`, shardGeo, matCrystal, false);
        shard.position.set(Math.cos(a) * rOrbit, Math.sin(a) * rOrbit, 0.04 * S * (i % 2 === 0 ? 1 : -1));
        shard.rotation.z = a - Math.PI * 0.5;
        shard.userData.allowFloat = true;
        ringInnerPivot.add(shard);
    }
    shardGeo.dispose();

    // Central Volumetric Rift Shell Pair (1 opaque core + 1 BLEND halo = zero glTF sort pop)
    const riftGeo = new THREE.SphereGeometry(L.rCore, lodSeg(22, 14), lodSeg(16, 10));
    riftGeo.scale(1.0, 1.08, 0.16);
    const riftPair = makeVolumetricShellPair('portal_dimensional_rift', riftGeo, matCore, matHalo, {
        coreScale: 0.78,
        gltfSafeOpaqueCore: true
    });
    riftPair.group.position.set(0, L.portalY, 0);
    riftPair.coreMesh.userData.allowFloat = true;
    riftPair.haloMesh.userData.allowFloat = true;
    animGroup.add(riftPair.group);

    // 5. Rear Arcane Accumulator Manifold & Conduits (Back-3/4 Polish)
    const rearCapBase = markNamedPart(makeMesh(
        'rear_accumulator_box',
        makeRecessedPanel(1.08 * S, 0.92 * S, 0.44 * S, 0.10 * S, 0.12 * S, 0.03 * S, { face: '-z' }),
        matIron
    ));
    rearCapBase.position.set(0, L.daisTopY + 0.46 * S, -(L.pillarD * 0.5 + 0.34 * S));
    animGroup.add(rearCapBase);

    const rearGaugeCore = makeMesh(
        'rear_mana_gauge',
        makeRoundedBox(0.68 * S, 0.52 * S, 0.10 * S, 0.02 * S, 1, 2.4),
        matCrystal,
        false
    );
    rearGaugeCore.position.set(0, L.daisTopY + 0.46 * S, -(L.pillarD * 0.5 + 0.44 * S));
    animGroup.add(rearGaugeCore);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        makeStrutBetween(
            `rear_conduit_${side}`,
            [sgn * 0.46 * S, L.daisTopY + 0.58 * S, -(L.pillarD * 0.5 + 0.32 * S)],
            [sgn * L.pillarSpanX, L.daisTopY + 0.92 * S, -(L.pillarD * 0.36)],
            0.055 * S,
            matBrass,
            { parent: animGroup, embed: 0.04 * S }
        );
    }

    // 6. Hero Asymmetric Accents: Left Faction War Banner + Right Mana Crystal Cluster & Front Braziers
    if (L.hasBannerAndCrystals) {
        const mastX = L.plinthHalfW - 0.36 * S;
        const mastZ = 0.28 * S;
        const mastH = L.pillarH + 1.15 * S;

        const mastFoot = makeMesh(
            'banner_mast_socket',
            makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 1, 2.4),
            matIron
        );
        mastFoot.position.set(mastX, L.daisTopY + 0.10 * S, mastZ);

        const mastPoleGeo = makeLatheProfile(
            [
                [0, 0],
                [0.058 * S, 0],
                [0.044 * S, mastH],
                [0, mastH]
            ],
            10
        );
        const mastPole = markNamedPart(makeMesh('faction_banner_mast', mastPoleGeo, matWood));
        mastPole.position.set(mastX, L.daisTopY + 0.08 * S, mastZ);

        const mastFinialGeo = bakeConvexEdgeHighlight(
            makeFaceted(
                makeLatheProfile(
                    [
                        [0, 0],
                        [0.10 * S, 0.12 * S],
                        [0, 0.32 * S]
                    ],
                    6
                )
            )
        );
        const mastFinial = makeMesh('banner_mast_finial', mastFinialGeo, matBrass);
        mastFinial.position.set(mastX, L.daisTopY + mastH + 0.05 * S, mastZ);

        const barY = L.daisTopY + mastH - 0.22 * S;
        makeStrutBetween(
            'banner_crossbar',
            [mastX - 0.06 * S, barY, mastZ],
            [mastX + 0.68 * S, barY - 0.04 * S, mastZ],
            0.032 * S,
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );

        const bannerGeo = makeSubdividedSheet(0.62 * S, 1.38 * S, 0.018 * S, {
            segX: 6,
            segY: 10,
            topWidthRatio: 1.0,
            bottomWidthRatio: 0.72,
            curveZ: 0.09 * S,
            pleatAmp: 0.028 * S,
            pleatCount: 2,
            centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('faction_banner_cloth', bannerGeo, matBanner));
        bannerCloth.receiveShadow = false;
        bannerCloth.position.set(mastX + 0.34 * S, barY - 0.02 * S, mastZ);
        animGroup.add(mastFoot, mastPole, mastFinial, bannerCloth);

        // Right-Side Mana Crystal Cluster (Non-overlapping footprints clamped inside plinth)
        const clusterBaseX = -(L.plinthHalfW - 0.44 * S);
        const clusterBaseZ = 0.24 * S;
        const crystalSpecs = [
            { name: 'mana_crystal_tall', dx: 0, dz: 0, h: 1.12 * S, r: 0.16 * S, rx: 0.08, rz: -0.14 },
            { name: 'mana_crystal_mid', dx: -0.16 * S, dz: 0.22 * S, h: 0.72 * S, r: 0.12 * S, rx: 0.18, rz: 0.22 },
            { name: 'mana_crystal_low', dx: 0.18 * S, dz: -0.20 * S, h: 0.56 * S, r: 0.11 * S, rx: -0.16, rz: -0.24 }
        ];
        for (const cs of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(
                makeFaceted(
                    makeLatheProfile(
                        [
                            [0, 0],
                            [cs.r, 0.04 * S],
                            [cs.r * 0.86, cs.h * 0.74],
                            [0, cs.h]
                        ],
                        6
                    )
                )
            );
            const cMesh = makeMesh(cs.name, cGeo, matCrystal);
            cMesh.position.set(clusterBaseX + cs.dx, L.daisTopY - 0.04 * S, clusterBaseZ + cs.dz);
            cMesh.rotation.set(cs.rx, rand() * Math.PI, cs.rz);
            animGroup.add(cMesh);
        }

        // Front Twin Clamped Corner Braziers
        const bowlGeo = makeLatheProfile(
            [
                [0, 0],
                [0.14 * S, 0],
                [0.11 * S, 0.26 * S],
                [0.24 * S, 0.36 * S],
                [0.20 * S, 0.44 * S],
                [0, 0.34 * S]
            ],
            12
        );
        const emberGeo = bakeConvexEdgeHighlight(
            makeFaceted(
                makeLatheProfile(
                    [
                        [0, 0],
                        [0.13 * S, 0.10 * S],
                        [0, 0.30 * S]
                    ],
                    6
                )
            )
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bx = sgn * (L.pillarSpanX + 0.12 * S);
            const bz = L.plinthHalfD - 0.48 * S;
            const bPed = makeMesh(`front_brazier_${side}`, bowlGeo, matIron);
            bPed.position.set(bx, L.daisTopY - 0.02 * S, bz);
            const bEmber = makeMesh(`front_brazier_flame_${side}`, emberGeo, matCrystal, false);
            bEmber.position.set(bx, L.daisTopY + 0.32 * S, bz);
            animGroup.add(bPed, bEmber);
        }
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Mandatory Sockets & Analytical Colliders (Doorway Left Clear for Minion Pathfinding)
    addSocket('front_entry', animGroup, [0, L.daisTopY, L.plinthHalfD + 0.18 * S], [0, 0, 0], {
        accepts: ['character_npc', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.archTopY + 0.24 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_origin', animGroup, [0, L.portalY, 0], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_status']
    });

    addCollider({
        name: 'col_portal_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.daisH) * 0.5, 0],
        halfExtents: [L.plinthHalfW, (L.plinthH + L.daisH) * 0.5, L.plinthHalfD],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_pillar_l',
        type: 'box',
        parentNode: animGroup,
        center: [L.pillarSpanX, L.daisTopY + L.pillarH * 0.5, 0],
        halfExtents: [L.pillarW * 0.55, L.pillarH * 0.5, L.pillarD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_pillar_r',
        type: 'box',
        parentNode: animGroup,
        center: [-L.pillarSpanX, L.daisTopY + L.pillarH * 0.5, 0],
        halfExtents: [L.pillarW * 0.55, L.pillarH * 0.5, L.pillarD * 0.55],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_portal_arch_top',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archTopY - 0.12 * S, 0],
        halfExtents: [L.pillarSpanX + L.pillarW * 0.4, 0.36 * S, L.pillarD * 0.52],
        layer: 'architecture'
    });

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