// Asset: golden_speckled_bird_egg | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Collectible gilded ovoid bird egg with sculpted mineral speckles, woven twig nest cradle, and filigree halo.

export const meta = {
    id: 'golden_speckled_bird_egg',
    name: 'Golden Speckled Bird Egg',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_egg', 'relic_collectible'],
    sceneTags: ['egg', 'bird_egg', 'golden_egg', 'speckled', 'treasure', 'loot', 'pickup', 'nest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eggAspect: { type: 'number', group: 'proportion', default: 1.38, min: 1.22, max: 1.56, step: 0.04 },
        hasNestCradle: { type: 'boolean', group: 'structure', default: true },
        hasFiligreeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Golden Egg',
            values: { rarity: 'legendary', accentColor: '', eggAspect: 1.38, hasNestCradle: true, hasFiligreeCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Speckled Egg',
            values: { rarity: 'rare', accentColor: '', eggAspect: 1.24, hasNestCradle: false, hasFiligreeCrown: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Royal Sunbird Relic',
            values: { rarity: 'legendary', accentColor: '', eggAspect: 1.52, hasNestCradle: true, hasFiligreeCrown: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Starlit Dawn Egg',
            values: { rarity: 'epic', accentColor: '#FFB833', eggAspect: 1.40, hasNestCradle: true, hasFiligreeCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Woodland Nest Egg',
            values: { rarity: 'epic', accentColor: '#FF5E7E', eggAspect: 1.30, hasNestCradle: true, hasFiligreeCrown: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'woven_songbird_nest', 'gilded_feather_charm', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFeatherGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eggAspect = clamp(options.eggAspect, 1.22, 1.56, 1.38);
    const hasNestCradle = options.hasNestCradle !== undefined ? Boolean(options.hasNestCradle) : true;
    const hasFiligreeCrown = options.hasFiligreeCrown !== undefined ? Boolean(options.hasFiligreeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, eggAspect, hasNestCradle, hasFiligreeCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: {
            shell: '#F3DC9E', speckleDark: '#87572A', speckleGold: '#E8C56E',
            metal: '#B8C4D0', twig: '#8E623A', moss: '#4E8F47', feather: '#FFF5DC', gem: '#4CC9F0'
        },
        epic: {
            shell: '#F4C95D', speckleDark: '#7C3E1E', speckleGold: '#FFE082',
            metal: '#D4A24C', twig: '#7E532E', moss: '#468240', feather: '#FFE6A8', gem: '#FF9E2C'
        },
        legendary: {
            shell: '#F7D25C', speckleDark: '#6E351A', speckleGold: '#FFF0A8',
            metal: '#E6B84C', twig: '#744A27', moss: '#3E7A3A', feather: '#FFF2C2', gem: '#FFAE2B'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const gemHex = resolveHex(accentColor, pal.gem);

    const rEggVal = 0.135 * S;
    const eggHVal = rEggVal * 2.0 * eggAspect;
    const eggBotYVal = 0.036 * S;
    const L = strictLayout({
        S,
        eggAspect,
        rEgg: rEggVal,
        eggH: eggHVal,
        eggBotY: eggBotYVal,
        eggTopY: eggBotYVal + eggHVal,
        eggCenterY: eggBotYVal + eggHVal * 0.48,
        rBase: rEggVal * 0.84,
        baseH: 0.044 * S,
        rNestOuter: rEggVal * 1.24,
        rRing: rEggVal + 0.044 * S,
        rMedallion: 0.026 * S,
        hasNestCradle,
        hasFiligreeCrown
    });

    const matShell = makeMat('mat_egg_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.80,
        clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matSpeckleDark = makeMat('mat_egg_speckle_dark', 'secondary_trim', {
        color: pal.speckleDark, roughness: 0.66, metalness: 0.08, aoMode: 'warm'
    });
    const matSpeckleGold = makeMat('mat_egg_speckle_gold', 'metal_hardware', {
        color: pal.speckleGold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMetal = makeMat('mat_egg_filigree', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRing = makeMat('mat_egg_halo_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matTwig = makeMat('mat_nest_twig', 'wood_natural', {
        color: pal.twig, roughness: 0.86, metalness: 0.0, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_nest_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
    });
    const matFeather = makeMat('mat_nest_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.54, metalness: 0.14, aoMode: 'warm'
    });
    const matGem = makeMat('mat_egg_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.22,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_egg_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2314';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F7D25C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0A8';
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.24, r * 0.34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.032;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * r * 0.28, cy + r * 0.14);
            ctx.quadraticCurveTo(cx + sgn * r * 0.66, cy - r * 0.05, cx + sgn * r * 0.56, cy - r * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFAE2B';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.50, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35, renderOrder: 3 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
        if (matByName.mat_egg_speckle_dark) matByName.mat_egg_speckle_dark.color.set(p.speckleDark);
        if (matByName.mat_egg_speckle_gold) matByName.mat_egg_speckle_gold.color.set(p.speckleGold);
        if (matByName.mat_egg_filigree) matByName.mat_egg_filigree.color.set(p.metal);
        if (matByName.mat_egg_halo_ring) matByName.mat_egg_halo_ring.color.set(p.metal);
        if (matByName.mat_nest_twig) matByName.mat_nest_twig.color.set(p.twig);
        if (matByName.mat_nest_moss) matByName.mat_nest_moss.color.set(p.moss);
        if (matByName.mat_nest_feather) matByName.mat_nest_feather.color.set(p.feather);
        if (matByName.mat_egg_gem) {
            matByName.mat_egg_gem.color.set(g);
            setDayEmissive(matByName.mat_egg_gem, g, 0.28);
            setNightEmissive(matByName.mat_egg_gem, g, 1.45);
        }
    });

    const evalEggR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.eggBotY) / L.eggH));
        const t = 2 * u - 1;
        const raw = Math.sqrt(Math.max(0, 1 - t * t)) * (1 - 0.19 * t - 0.04 * t * t);
        return L.rEgg * (raw / 1.017);
    };

    const evalEggNormal = (y, azRad) => {
        const eps = 0.0025 * S;
        const y0 = Math.max(L.eggBotY + 0.002 * S, Math.min(L.eggTopY - 0.002 * S, y));
        const drdy = (evalEggR(y0 + eps) - evalEggR(y0 - eps)) / (2 * eps);
        const invLen = 1 / Math.hypot(1, -drdy);
        const nr = invLen;
        const ny = -drdy * invLen;
        return new THREE.Vector3(Math.cos(azRad) * nr, ny, Math.sin(azRad) * nr).normalize();
    };

    // Primary sculpted ovoid bird egg shell
    const eggProfile = [[0, L.eggBotY]];
    const profileSteps = 22;
    for (let i = 1; i < profileSteps; i++) {
        const u = i / profileSteps;
        const y = L.eggBotY + u * L.eggH;
        eggProfile.push([Math.max(0.001 * S, evalEggR(y)), y]);
    }
    eggProfile.push([0, L.eggTopY]);
    const eggGeo = makeLatheProfile(eggProfile, 24);
    const eggMesh = markNamedPart(makeMesh('egg_shell_main', eggGeo, matShell));
    animGroup.add(eggMesh);
    eggGeo.dispose();

    // Sculpted organic speckles hugging the ovoid shell across all 4 quadrants
    const speckleGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, seed: 42 });
    const upVec = new THREE.Vector3(0, 1, 0);
    const speckleLayout = [
        [0.24, 0.25, 0.022, 0.015, true],
        [0.34, 0.85, 0.026, 0.018, false],
        [0.46, 1.48, 0.019, 0.014, true],
        [0.28, 2.05, 0.024, 0.016, true],
        [0.54, 2.68, 0.021, 0.015, false],
        [0.36, 3.30, 0.025, 0.017, true],
        [0.64, 3.88, 0.018, 0.013, true],
        [0.30, 4.42, 0.023, 0.016, false],
        [0.50, 5.05, 0.020, 0.014, true],
        [0.40, 5.72, 0.025, 0.017, true],
        [0.72, 0.58, 0.016, 0.012, true],
        [0.68, 1.95, 0.017, 0.012, false],
        [0.78, 3.12, 0.015, 0.011, true],
        [0.74, 4.78, 0.016, 0.012, true],
        [0.58, 0.12, 0.018, 0.013, false],
        [0.62, 5.42, 0.015, 0.011, true]
    ];
    for (let i = 0; i < speckleLayout.length; i++) {
        const [u, az, rx, rz, isDark] = speckleLayout[i];
        const y = L.eggBotY + u * L.eggH;
        const r = evalEggR(y);
        const nrm = evalEggNormal(y, az);
        const sp = makeMesh(`egg_speckle_${i + 1}`, speckleGeo, isDark ? matSpeckleDark : matSpeckleGold, false);
        sp.position.set(
            Math.cos(az) * r - nrm.x * 0.0018 * S,
            y - nrm.y * 0.0018 * S,
            Math.sin(az) * r - nrm.z * 0.0018 * S
        );
        sp.quaternion.setFromUnitVectors(upVec, nrm);
        sp.rotateY((rand() - 0.5) * 1.4);
        sp.scale.set(rx * S, 0.0046 * S, rz * S);
        animGroup.add(sp);
    }
    speckleGeo.dispose();

    // Base brass plinth ring & 3 cradling claw-feet (flat grounded at y = 0)
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.96, 0.014 * S], [L.rBase * 0.84, 0.026 * S],
        [L.rBase * 0.88, L.baseH], [L.rBase * 0.72, L.baseH], [L.rBase * 0.58, 0.016 * S], [0, 0.016 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('egg_base_plinth', baseGeo, matMetal)));
    baseGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const az = (i * 2 * Math.PI) / 3 + Math.PI / 6;
        const c = Math.cos(az), s = Math.sin(az);
        const clawPts = [];
        for (let k = 0; k <= 5; k++) {
            const u = 0.04 + (k / 5) * 0.18;
            const y = Math.max(0.016 * S, L.eggBotY + u * L.eggH);
            const r = Math.max(L.rBase * 0.78, evalEggR(y) + 0.005 * S);
            clawPts.push([c * r, y, s * r]);
        }
        const clawGeo = makeTaperedTube(clawPts, [0.011 * S, 0.009 * S, 0.006 * S], 10, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`egg_base_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    // Front brass crest medallion + crisp circular avian emblem decal
    const medZ = hasNestCradle ? L.rNestOuter - 0.004 * S : L.rBase + 0.004 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rMedallion * 0.92, -0.014 * S],
        [L.rMedallion, -0.003 * S], [L.rMedallion * 0.96, 0.006 * S], [0, 0.006 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('egg_front_medallion', medGeo, matMetal));
    medMesh.position.set(0, 0.032 * S, medZ);
    animGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('egg_crest_decal', medMesh, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Optional woven twig & moss nest cradle with asymmetric golden-tipped feathers
    if (hasNestCradle) {
        for (let tier = 0; tier < 2; tier++) {
            const rTier = L.rNestOuter * (tier === 0 ? 0.95 : 0.90);
            const yTier = (tier === 0 ? 0.018 : 0.044) * S;
            for (let t = 0; t < 4; t++) {
                const startA = (t * Math.PI * 0.5) + tier * 0.42;
                const arcPts = [];
                for (let k = 0; k <= 6; k++) {
                    const a = startA + (k / 6) * (Math.PI * 0.68);
                    const wobR = rTier + Math.sin(k * 1.3 + t) * 0.009 * S;
                    const wobY = Math.max(0.014 * S, yTier + Math.cos(k * 1.5 + tier) * 0.007 * S);
                    arcPts.push([Math.cos(a) * wobR, wobY, Math.sin(a) * wobR]);
                }
                const twigGeo = makeTaperedTube(arcPts, [0.013 * S, 0.015 * S, 0.010 * S], 10, 6, { profile: 'round' });
                animGroup.add(makeMesh(`nest_twig_${tier * 4 + t + 1}`, twigGeo, matTwig));
                twigGeo.dispose();
            }
        }

        const mossGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.2, scaleY: 0.62, seed: 19 });
        for (let m = 0; m < 4; m++) {
            const az = m * Math.PI * 0.5 + 0.62;
            const moss = makeMesh(`nest_moss_tuft_${m + 1}`, mossGeo, matMoss);
            moss.position.set(Math.cos(az) * L.rNestOuter * 0.84, 0.046 * S, Math.sin(az) * L.rNestOuter * 0.84);
            moss.rotation.set((rand() - 0.5) * 0.14, az, (rand() - 0.5) * 0.14);
            animGroup.add(moss);
        }
        mossGeo.dispose();

        // Asymmetric tucked feathers for silhouette & narrative charm
        const fGeo1 = makeFeatherGeo(0.115 * S, 0.030 * S, 0.006 * S, { side: 'l', droop: 0.014 * S, style: 'avian_organic' });
        const feather1 = markNamedPart(makeMesh('nest_feather_accent_1', fGeo1, matFeather));
        feather1.position.set(L.rNestOuter * 0.72, 0.048 * S, -L.rNestOuter * 0.36);
        feather1.rotation.set(-0.34, 1.15, -0.18);
        animGroup.add(feather1);
        fGeo1.dispose();

        const fGeo2 = makeFeatherGeo(0.092 * S, 0.025 * S, 0.005 * S, { side: 'r', droop: 0.010 * S, style: 'avian_organic' });
        const feather2 = makeMesh('nest_feather_accent_2', fGeo2, matFeather);
        feather2.position.set(-L.rNestOuter * 0.74, 0.046 * S, L.rNestOuter * 0.26);
        feather2.rotation.set(-0.28, -1.28, 0.16);
        animGroup.add(feather2);
        fGeo2.dispose();
    }

    // Core energy pivot inside/at the relic heart
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.eggCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006, bobHz: 0.8 }
    });
    const heartGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
    const heartMesh = makeMesh('egg_inner_heart_gem', heartGeo, matGem, false);
    corePivot.add(heartMesh);
    heartGeo.dispose();

    // Optional gilded filigree calyx, equatorial band, crest gem, crown finial & orbiting shimmer ring
    if (hasFiligreeCrown) {
        const yEq = L.eggBotY + L.eggH * 0.36;
        const rEq = evalEggR(yEq) + 0.005 * S;
        const bandPts = [];
        for (let k = 0; k <= 24; k++) {
            const a = (k / 24) * Math.PI * 2;
            const yWave = yEq + Math.sin(a * 6) * 0.007 * S;
            const rWave = evalEggR(yWave) + 0.005 * S;
            bandPts.push([Math.cos(a) * rWave, yWave, Math.sin(a) * rWave]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.006 * S, 24, 6, { profile: 'strap', closed: true });
        animGroup.add(markNamedPart(makeMesh('egg_filigree_equator_band', bandGeo, matMetal)));
        bandGeo.dispose();

        for (let p = 0; p < 6; p++) {
            const az = (p * Math.PI) / 3;
            const c = Math.cos(az), s = Math.sin(az);
            const petPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = 0.10 + (k / 6) * 0.28;
                const y = L.eggBotY + u * L.eggH;
                const r = evalEggR(y) + 0.0055 * S;
                petPts.push([c * r, y, s * r]);
            }
            const petGeo = makeTaperedTube(petPts, [0.009 * S, 0.007 * S, 0.004 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`egg_filigree_petal_${p + 1}`, petGeo, matMetal));
            petGeo.dispose();
        }

        // Front bezel + faceted glowing crest gem, plus rear counter-clasp for back_34 polish
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.004 * S], [0.016 * S, 0.009 * S], [0, 0.005 * S]
        ], 12));
        bezelGeo.rotateX(Math.PI * 0.5);
        const frontBezel = makeMesh('egg_crest_bezel', bezelGeo, matMetal);
        frontBezel.position.set(0, yEq, rEq + 0.003 * S);
        animGroup.add(frontBezel);

        const rearClasp = makeMesh('egg_rear_clasp', bezelGeo, matMetal);
        rearClasp.position.set(0, yEq, -(rEq + 0.003 * S));
        rearClasp.rotation.y = Math.PI;
        animGroup.add(rearClasp);
        bezelGeo.dispose();

        const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
        const crestGem = markNamedPart(makeMesh('egg_crest_gem', crestGemGeo, matGem, false));
        crestGem.position.set(0, yEq, rEq + 0.011 * S);
        crestGem.scale.set(0.92, 1.18, 0.65);
        animGroup.add(crestGem);
        crestGemGeo.dispose();

        // Apex crown finial cap
        const yCapBase = L.eggBotY + L.eggH * 0.93;
        const rCapBase = evalEggR(yCapBase) + 0.005 * S;
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, yCapBase], [rCapBase, yCapBase], [rCapBase * 0.65, L.eggTopY + 0.008 * S],
            [0.012 * S, L.eggTopY + 0.018 * S], [0.016 * S, L.eggTopY + 0.032 * S], [0, L.eggTopY + 0.044 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('egg_crown_finial', capGeo, matMetal)));
        capGeo.dispose();

        // Orbiting golden shimmer ring on zeroed ring_1_pivot
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.eggCenterY + 0.01 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.8 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', [0.30, 0, 0.22]);

        const ringPts = [];
        for (let k = 0; k <= 28; k++) {
            const a = (k / 28) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const haloGeo = makeTaperedTube(ringPts, 0.0055 * S, 28, 6, { profile: 'strap', closed: true });
        const haloMesh = markNamedPart(makeMesh('egg_orbit_ring', haloGeo, matRing, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        for (let m = 0; m < 4; m++) {
            const a = m * Math.PI * 0.5;
            const mote = makeMesh(`egg_halo_mote_${m + 1}`, moteGeo, matGem, false);
            mote.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
            mote.scale.set(0.85, 1.35, 0.85);
            mote.userData.allowFloat = true;
            ringOffset.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.eggCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_egg_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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