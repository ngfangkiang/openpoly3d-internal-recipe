// Asset: sand_dollar_shell | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi coastal sand dollar shell with 5-petal ambulacral relief, keyhole lunules & tidepool sand plinth.
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | 5-tier PBR roughness ladder.

export const meta = {
    id: 'sand_dollar_shell',
    name: 'Sand Dollar Shell',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'coastal_collectible', 'night_bioluminescence'],
    sceneTags: ['shell', 'sand_dollar', 'beach', 'tropical', 'coastal', 'ocean', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_bleached', options: ['sun_bleached', 'rose_coral', 'tidal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellDiameter: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.06 },
        domeHeight: { type: 'number', group: 'proportion', default: 0.11, min: 0.08, max: 0.15, step: 0.01 },
        hasTidepoolAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sun-Bleached Shore',
            values: { colorway: 'sun_bleached', accentColor: '', shellDiameter: 0.56, domeHeight: 0.11, hasTidepoolAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Sand Dollar',
            values: { colorway: 'sun_bleached', accentColor: '', shellDiameter: 0.42, domeHeight: 0.08, hasTidepoolAccents: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coral Relic',
            values: { colorway: 'rose_coral', accentColor: '', shellDiameter: 0.72, domeHeight: 0.15, hasTidepoolAccents: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Tide',
            values: { colorway: 'tidal_jade', accentColor: '#00E5FF', shellDiameter: 0.60, domeHeight: 0.12, hasTidepoolAccents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Coral Specimen',
            values: { colorway: 'rose_coral', accentColor: '#FF9E2C', shellDiameter: 0.64, domeHeight: 0.10, hasTidepoolAccents: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['starfish_coral_cluster', 'spiral_conch_shell', 'driftwood_lantern_post', 'tidal_rock_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_bleached', 'rose_coral', 'tidal_jade'], 'sun_bleached');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellDiameter = clamp(options.shellDiameter, 0.42, 0.72, 0.56);
    const domeHeight = clamp(options.domeHeight, 0.08, 0.15, 0.11);
    const hasTidepoolAccents = options.hasTidepoolAccents !== undefined ? Boolean(options.hasTidepoolAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shellDiameter, domeHeight, hasTidepoolAccents, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sun_bleached: {
            shell: '#F6EFE2',
            shellTrim: '#E7D8BE',
            petalInlay: '#D4BE98',
            lunuleDark: '#6A5844',
            sand: '#E2C285',
            wetSand: '#C49F64',
            pebble: '#7B848E',
            whelk: '#E9B996',
            kelp: '#3D7A56',
            seaGlass: '#6ED4C8',
            glow: '#FFCE6B'
        },
        rose_coral: {
            shell: '#F7E7E0',
            shellTrim: '#E6BEB2',
            petalInlay: '#D69588',
            lunuleDark: '#6E4540',
            sand: '#E4C490',
            wetSand: '#C39A68',
            pebble: '#7C7882',
            whelk: '#F0A88A',
            kelp: '#4E7D58',
            seaGlass: '#F29A86',
            glow: '#FF9E2C'
        },
        tidal_jade: {
            shell: '#E8F2EC',
            shellTrim: '#C5DDD4',
            petalInlay: '#8FB9AD',
            lunuleDark: '#365652',
            sand: '#D8C398',
            wetSand: '#A59574',
            pebble: '#63767C',
            whelk: '#D8C9A8',
            kelp: '#2D6B5E',
            seaGlass: '#56D6E8',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_bleached;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShellVal = shellDiameter * 0.5 * S;
    const rPlinthVal = Math.max(rShellVal * 1.48, 0.36 * S);

    const L = strictLayout({
        S,
        rShell: rShellVal,
        domeH: domeHeight * S,
        rimThick: 0.022 * S,
        rPlinth: rPlinthVal,
        moundH: 0.082 * S,
        shellTiltX: 0.24,
        shellCenterY: 0.118 * S,
        shellCenterZ: 0.015 * S,
        hasTidepoolAccents: hasTidepoolAccents ? 1 : 0
    });

    const evalDomeY = (r) => {
        const u = Math.min(1, Math.max(0, r / L.rShell));
        const arch = Math.cos(u * Math.PI * 0.5);
        return L.rimThick * 0.42 + (L.domeH - L.rimThick * 0.42) * Math.pow(arch, 0.78);
    };

    const matShell = makeMat('mat_sand_dollar_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.56,
        metalness: 0.03,
        microKind: 'horn_bone',
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matShellTrim = makeMat('mat_sand_dollar_trim', 'secondary_trim', {
        color: pal.shellTrim,
        roughness: 0.46,
        metalness: 0.04,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matPetalInlay = makeMat('mat_sand_dollar_petal', 'secondary_trim', {
        color: pal.petalInlay,
        roughness: 0.62,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLunule = makeMat('mat_sand_dollar_lunule', 'stone_mineral', {
        color: pal.lunuleDark,
        roughness: 0.84,
        metalness: 0.02
    });
    const matSand = makeMat('mat_beach_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.90,
        metalness: 0.01,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matWetSand = makeMat('mat_wet_sand', 'stone_mineral', {
        color: pal.wetSand,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matPebble = makeMat('mat_sea_pebble', 'stone_mineral', {
        color: pal.pebble,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matWhelk = makeMat('mat_spiral_whelk', 'organic_skin', {
        color: pal.whelk,
        roughness: 0.34,
        metalness: 0.06,
        aoMode: 'warm'
    });
    const matKelp = makeMat('mat_sea_kelp', 'cloth_accent', {
        color: pal.kelp,
        roughness: 0.44,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matSeaGlass = makeMat('mat_sea_glass', 'glass_clear', {
        color: pal.seaGlass,
        roughness: 0.12,
        metalness: 0.12,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
        dayEmissive: pal.seaGlass,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matPearl = makeMat('mat_nacre_pearl', 'metal_hardware', {
        color: '#FFF9F0',
        roughness: 0.12,
        metalness: 0.34,
        hdrMetalness: 0.55,
        clearcoat: 0.6,
        clearcoatRoughness: 0.12
    });
    const matBioGlow = makeMat('mat_bio_pore_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.16,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sand_dollar_shell) matByName.mat_sand_dollar_shell.color.set(p.shell);
        if (matByName.mat_sand_dollar_trim) matByName.mat_sand_dollar_trim.color.set(p.shellTrim);
        if (matByName.mat_sand_dollar_petal) matByName.mat_sand_dollar_petal.color.set(p.petalInlay);
        if (matByName.mat_sand_dollar_lunule) matByName.mat_sand_dollar_lunule.color.set(p.lunuleDark);
        if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
        if (matByName.mat_wet_sand) matByName.mat_wet_sand.color.set(p.wetSand);
        if (matByName.mat_sea_pebble) matByName.mat_sea_pebble.color.set(p.pebble);
        if (matByName.mat_spiral_whelk) matByName.mat_spiral_whelk.color.set(p.whelk);
        if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
        if (matByName.mat_sea_glass) {
            matByName.mat_sea_glass.color.set(p.seaGlass);
            setDayEmissive(matByName.mat_sea_glass, p.seaGlass, 0.08);
            setNightEmissive(matByName.mat_sea_glass, g, 0.55);
        }
        if (matByName.mat_bio_pore_glow) {
            matByName.mat_bio_pore_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_pore_glow, g, 0.16);
            setNightEmissive(matByName.mat_bio_pore_glow, g, 1.55);
        }
    });

    // 1. Sculpted Coastal Sand Mound Plinth & Wet-Sand Tidal Ring
    const moundProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.0, L.moundH * 0.24],
        [L.rPlinth * 0.92, L.moundH * 0.62],
        [L.rPlinth * 0.74, L.moundH * 0.88],
        [L.rPlinth * 0.42, L.moundH * 0.98],
        [0, L.moundH]
    ];
    const sandMound = markNamedPart(makeMesh(
        'sand_mound_base',
        makeLatheProfile(moundProfile, 28, [1.05, 1.0, 0.96]),
        matSand
    ));
    animGroup.add(sandMound);

    const tideRingProfile = [
        [0, 0.006 * S],
        [L.rPlinth * 0.78, 0.006 * S],
        [L.rPlinth * 0.80, L.moundH * 0.78],
        [L.rPlinth * 0.66, L.moundH * 1.02],
        [0, L.moundH * 1.06]
    ];
    const wetSandRing = makeMesh(
        'sand_tide_ring',
        makeLatheProfile(tideRingProfile, 24, [1.02, 1.0, 0.95]),
        matWetSand
    );
    animGroup.add(wetSandRing);

    const cradleBerm = makeMesh(
        'sand_cradle_berm',
        makeSmoothBlob(L.rShell * 0.62, { wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.4, scaleX: 1.18, scaleY: 0.34, scaleZ: 0.92, seed: 17 }),
        matSand
    );
    cradleBerm.position.set(0, L.moundH * 0.94, -L.rShell * 0.26);
    animGroup.add(cradleBerm);

    // 2. Hero Sand Dollar Shell Group (tilted gently toward +Z for iconic 5-petal star readability)
    const shellHost = makeGroup('sand_dollar_specimen');
    shellHost.position.set(0, L.shellCenterY, L.shellCenterZ);
    shellHost.rotation.set(L.shellTiltX, 0.08, -0.05);
    animGroup.add(shellHost);

    const shellProfile = [
        [0, -0.008 * S],
        [L.rShell * 0.42, -0.010 * S],
        [L.rShell * 0.82, -0.004 * S],
        [L.rShell * 0.96, L.rimThick * 0.24],
        [L.rShell * 1.0, L.rimThick * 0.46],
        [L.rShell * 0.95, L.rimThick * 0.72],
        [L.rShell * 0.78, evalDomeY(L.rShell * 0.78)],
        [L.rShell * 0.54, evalDomeY(L.rShell * 0.54)],
        [L.rShell * 0.28, evalDomeY(L.rShell * 0.28)],
        [0, L.domeH]
    ];
    const shellBody = markNamedPart(makeMesh(
        'sand_dollar_test',
        bakeConvexEdgeHighlight(makeLatheProfile(shellProfile, 36, [1.0, 1.0, 1.02]), 0.08),
        matShell
    ));
    shellHost.add(shellBody);

    // Scalloped marginal rim bead with 5 subtle peripheral notches
    const rimPts = [];
    const rimSamples = 40;
    for (let i = 0; i < rimSamples; i++) {
        const a = (i / rimSamples) * Math.PI * 2;
        const notch = Math.pow(Math.max(0, Math.cos(5 * (a + Math.PI * 0.5))), 8);
        const rMod = L.rShell * (0.985 - 0.042 * notch + 0.009 * Math.sin(10 * a));
        rimPts.push([Math.cos(a) * rMod, L.rimThick * 0.46, Math.sin(a) * rMod * 1.02]);
    }
    const rimCollar = markNamedPart(makeMesh(
        'sand_dollar_rim_collar',
        makeTaperedTube(rimPts, L.rimThick * 0.52, 48, 8, { closed: true, profile: 'round' }),
        matShellTrim
    ));
    shellHost.add(rimCollar);

    // Underside oral peristome ring for back_34 anatomical authenticity
    const oralRing = makeMesh(
        'sand_dollar_oral_ring',
        makeLatheProfile([
            [0, -0.015 * S],
            [L.rShell * 0.22, -0.015 * S],
            [L.rShell * 0.26, -0.004 * S],
            [0, -0.004 * S]
        ], 18),
        matShellTrim
    );
    shellHost.add(oralRing);

    // 512px Calcareous Ambulacral Pore-Pair & Suture Decal (circular, clipped cleanly inside dome)
    const shellDecalMat = makeCanvasDecal('mat_sand_dollar_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;

        ctx2d.clearRect(0, 0, w, h);

        // Soft radial calcareous plate suture lines
        ctx2d.strokeStyle = 'rgba(130, 108, 82, 0.22)';
        ctx2d.lineWidth = 2.2;
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rMax * 0.14, cy + Math.sin(ang) * rMax * 0.14);
            ctx2d.lineTo(cx + Math.cos(ang) * rMax * 0.94, cy + Math.sin(ang) * rMax * 0.94);
            ctx2d.stroke();
        }

        // Concentric growth striations
        ctx2d.strokeStyle = 'rgba(140, 118, 92, 0.14)';
        ctx2d.lineWidth = 1.6;
        for (const frac of [0.34, 0.56, 0.76, 0.90]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
            ctx2d.stroke();
        }

        // 5 ambulacral petals with delicate stippled pore-pair rows
        for (let i = 0; i < 5; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(ang);

            // Petal outline tint
            ctx2d.fillStyle = 'rgba(182, 152, 112, 0.22)';
            ctx2d.beginPath();
            ctx2d.moveTo(rMax * 0.10, 0);
            ctx2d.quadraticCurveTo(rMax * 0.36, -rMax * 0.14, rMax * 0.58, 0);
            ctx2d.quadraticCurveTo(rMax * 0.36, rMax * 0.14, rMax * 0.10, 0);
            ctx2d.closePath();
            ctx2d.fill();

            // Stippled pore-pairs along both margins of each petal
            ctx2d.fillStyle = 'rgba(92, 74, 54, 0.56)';
            for (let p = 0; p < 11; p++) {
                const t = 0.14 + (p / 10) * 0.42;
                const halfW = Math.sin(((t - 0.10) / 0.48) * Math.PI) * rMax * 0.095;
                for (const sgn of [-1, 1]) {
                    ctx2d.beginPath();
                    ctx2d.arc(rMax * t, sgn * halfW, 2.3, 0, Math.PI * 2);
                    ctx2d.fill();
                    ctx2d.beginPath();
                    ctx2d.arc(rMax * t, sgn * (halfW + 6.5), 1.6, 0, Math.PI * 2);
                    ctx2d.fill();
                }
            }
            ctx2d.restore();
        }

        // Apical rosette center
        ctx2d.fillStyle = 'rgba(110, 88, 64, 0.40)';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.055, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.46, metalness: 0.03 });

    mountSurfaceDecal(
        'sand_dollar_pore_decal',
        shellBody,
        shellDecalMat,
        [L.rShell * 1.72, L.rShell * 1.72],
        { face: '+y', shape: 'circle', surfaceOffset: 0.0048 * S, conformToSurface: 'auto', parent: shellHost }
    );

    // 3. Sculpted 5-Petal Ambulacral Star Relief, Keyhole Lunules & Apical Boss
    const apicalBoss = markNamedPart(makeMesh(
        'sand_dollar_apical_boss',
        makeLatheProfile([
            [0, 0],
            [L.rShell * 0.11, 0],
            [L.rShell * 0.09, 0.011 * S],
            [0, 0.015 * S]
        ], 16),
        matShellTrim
    ));
    apicalBoss.position.set(0, L.domeH - 0.005 * S, 0);
    shellHost.add(apicalBoss);

    const petalShapePts = [
        [0.0, -0.012 * S],
        [L.rShell * 0.14, -L.rShell * 0.072],
        [L.rShell * 0.34, -L.rShell * 0.088],
        [L.rShell * 0.49, -L.rShell * 0.038],
        [L.rShell * 0.54, 0],
        [L.rShell * 0.49, L.rShell * 0.038],
        [L.rShell * 0.34, L.rShell * 0.088],
        [L.rShell * 0.14, L.rShell * 0.072]
    ];
    const petalBedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalShapePts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S }), 0.08);
    const bioPoreGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
    const lunuleSlotGeo = makeRoundedBox(L.rShell * 0.19, 0.012 * S, L.rShell * 0.052, 0.005 * S, 2, 2.6);
    const lunuleRimGeo = makeRoundedBox(L.rShell * 0.225, 0.009 * S, L.rShell * 0.078, 0.004 * S, 2, 2.5);

    for (let i = 0; i < 5; i++) {
        const ang = -Math.PI * 0.5 + (i * Math.PI * 2) / 5;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        // Raised conformal teardrop ridge looping each petal
        const ridgePts = [];
        const segN = 16;
        for (let k = 0; k < segN; k++) {
            const t = (k / segN) * Math.PI * 2;
            const u = 0.5 - 0.5 * Math.cos(t);
            const rLocal = L.rShell * (0.09 + u * 0.50);
            const latOffset = Math.sin(t) * Math.sin(u * Math.PI) * L.rShell * 0.092;
            const px = cosA * rLocal - sinA * latOffset;
            const pz = sinA * rLocal + cosA * latOffset;
            const rDist = Math.hypot(px, pz);
            ridgePts.push([px, evalDomeY(rDist) + 0.0035 * S, pz]);
        }
        const petalRidge = markNamedPart(makeMesh(
            `ambulacral_petal_ridge_${i + 1}`,
            makeTaperedTube(ridgePts, 0.0068 * S, 24, 6, { closed: true, profile: 'round' }),
            matShellTrim
        ));
        shellHost.add(petalRidge);

        // Recessed petal inlay bed conforming to mid-petal slope
        const rMid = L.rShell * 0.34;
        const slopePitch = Math.atan2(evalDomeY(L.rShell * 0.14) - evalDomeY(L.rShell * 0.54), L.rShell * 0.40);
        const petalBed = makeMesh(`ambulacral_petal_inlay_${i + 1}`, petalBedGeo, matPetalInlay);
        petalBed.position.set(cosA * L.rShell * 0.08, evalDomeY(rMid) + 0.004 * S, sinA * L.rShell * 0.08);
        petalBed.rotation.set(0, -ang, -slopePitch);
        shellHost.add(petalBed);

        // Subtle glowing / pearlescent apical dewdrop pore inside each petal
        const rPore = L.rShell * 0.22;
        const bioPore = makeMesh(`bio_pore_bead_${i + 1}`, bioPoreGeo, matBioGlow, false);
        bioPore.position.set(cosA * rPore, evalDomeY(rPore) + 0.009 * S, sinA * rPore);
        shellHost.add(bioPore);

        // Keyhole lunule slot + raised calcareous lip at outer radius
        const lunAng = ang + (i === 2 ? 0 : Math.PI / 5);
        const lCos = Math.cos(lunAng);
        const lSin = Math.sin(lunAng);
        const rLun = L.rShell * 0.74;
        const lunSlope = Math.atan2(evalDomeY(L.rShell * 0.64) - evalDomeY(L.rShell * 0.84), L.rShell * 0.20);

        const lunRim = makeMesh(`keyhole_lunule_rim_${i + 1}`, lunuleRimGeo, matShellTrim);
        lunRim.position.set(lCos * rLun, evalDomeY(rLun) + 0.001 * S, lSin * rLun);
        lunRim.rotation.set(0, -lunAng, -lunSlope);
        shellHost.add(lunRim);

        const lunSlot = markNamedPart(makeMesh(`keyhole_lunule_slot_${i + 1}`, lunuleSlotGeo, matLunule));
        lunSlot.position.set(lCos * rLun, evalDomeY(rLun) + 0.004 * S, lSin * rLun);
        lunSlot.rotation.set(0, -lunAng, -lunSlope);
        shellHost.add(lunSlot);
    }
    petalBedGeo.dispose();
    bioPoreGeo.dispose();
    lunuleSlotGeo.dispose();
    lunuleRimGeo.dispose();

    // 4. Optional Tidepool Accents (Asymmetric Whelk Shell, Sea Glass, Pebbles & Kelp Fronds)
    if (hasTidepoolAccents) {
        // Sculpted spiral whelk shell on front-right sand shoulder (clamped inside plinth)
        const whelkGroup = makeGroup('companion_spiral_whelk');
        whelkGroup.position.set(-L.rPlinth * 0.56, L.moundH * 0.74, L.rPlinth * 0.42);
        whelkGroup.rotation.set(0.16, 0.65, -0.22);
        animGroup.add(whelkGroup);

        const whelkProfile = [
            [0, -0.055 * S],
            [0.036 * S, -0.040 * S],
            [0.044 * S, -0.015 * S],
            [0.032 * S, 0.004 * S],
            [0.035 * S, 0.022 * S],
            [0.024 * S, 0.038 * S],
            [0.022 * S, 0.054 * S],
            [0.012 * S, 0.072 * S],
            [0, 0.092 * S]
        ];
        const whelkMesh = markNamedPart(makeMesh('spiral_whelk_body', makeLatheProfile(whelkProfile, 18), matWhelk));
        whelkMesh.rotation.z = -Math.PI * 0.5;
        whelkGroup.add(whelkMesh);

        const whelkLip = makeMesh(
            'spiral_whelk_lip',
            makeRoundedBox(0.038 * S, 0.030 * S, 0.028 * S, 0.008 * S, 2, 2.5),
            matShellTrim
        );
        whelkLip.position.set(-0.040 * S, 0.006 * S, 0.024 * S);
        whelkGroup.add(whelkLip);

        // Tumbled glossy sea-glass droplets & nacre pearl on front-left sand bed
        const glassSpecs = [
            ['sea_glass_drop_1', L.rPlinth * 0.54, L.moundH * 0.72, L.rPlinth * 0.44, 0.032 * S, 0.35],
            ['sea_glass_drop_2', L.rPlinth * 0.64, L.moundH * 0.64, L.rPlinth * 0.30, 0.022 * S, -0.55]
        ];
        for (const [gName, gx, gy, gz, rG, ry] of glassSpecs) {
            const gMesh = markNamedPart(makeMesh(
                gName,
                makeSmoothBlob(rG, { wSeg: 12, hSeg: 10, amp: 0.14, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.92, seed: Math.round(rG * 1000) }),
                matSeaGlass,
                false
            ));
            gMesh.position.set(gx, gy, gz);
            gMesh.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
            animGroup.add(gMesh);
        }

        const tidePearl = markNamedPart(makeMesh(
            'tidepool_nacre_pearl',
            makeSmoothBlob(0.020 * S, { wSeg: 12, hSeg: 10, amp: 0.02 }),
            matPearl
        ));
        tidePearl.position.set(L.rPlinth * 0.44, L.moundH * 0.84, L.rPlinth * 0.50);
        animGroup.add(tidePearl);

        // 4 matte coastal pebbles tucked around rear & side sand shoulders (back_34 polish)
        const pebbleSpecs = [
            ['beach_pebble_1', -L.rPlinth * 0.58, L.moundH * 0.66, -L.rPlinth * 0.38, 0.048 * S, 1.32, 0.62, 0.95],
            ['beach_pebble_2', -L.rPlinth * 0.44, L.moundH * 0.72, -L.rPlinth * 0.52, 0.034 * S, 1.15, 0.68, 1.05],
            ['beach_pebble_3', L.rPlinth * 0.52, L.moundH * 0.66, -L.rPlinth * 0.44, 0.042 * S, 1.28, 0.58, 0.88],
            ['beach_pebble_4', L.rPlinth * 0.22, L.moundH * 0.74, -L.rPlinth * 0.62, 0.030 * S, 1.18, 0.65, 1.10]
        ];
        for (const [pName, px, py, pz, rP, sx, sy, sz] of pebbleSpecs) {
            const peb = makeMesh(
                pName,
                makeSmoothBlob(rP, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: Math.round(Math.abs(px * 900)) }),
                matPebble
            );
            peb.position.set(px, py, pz);
            peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(peb);
        }

        // 2 curled kelp ribbons draped across the left-rear sand shoulder
        const kelpPts1 = [
            [L.rPlinth * 0.30, L.moundH * 0.80, -L.rPlinth * 0.42],
            [L.rPlinth * 0.46, L.moundH * 0.86, -L.rPlinth * 0.28],
            [L.rPlinth * 0.60, L.moundH * 0.78, -L.rPlinth * 0.08],
            [L.rPlinth * 0.66, L.moundH * 0.66, L.rPlinth * 0.12]
        ];
        const kelp1 = markNamedPart(makeMesh(
            'sea_kelp_ribbon_1',
            makeTaperedTube(kelpPts1, [0.012 * S, 0.022 * S, 0.018 * S, 0.008 * S], 18, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }),
            matKelp
        ));
        animGroup.add(kelp1);

        const kelpPts2 = [
            [-L.rPlinth * 0.24, L.moundH * 0.82, -L.rPlinth * 0.50],
            [-L.rPlinth * 0.40, L.moundH * 0.84, -L.rPlinth * 0.34],
            [-L.rPlinth * 0.58, L.moundH * 0.74, -L.rPlinth * 0.16]
        ];
        const kelp2 = makeMesh(
            'sea_kelp_ribbon_2',
            makeTaperedTube(kelpPts2, [0.010 * S, 0.018 * S, 0.007 * S], 14, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] }),
            matKelp
        );
        animGroup.add(kelp2);
    }

    // 5. Standard Static Diorama Sockets & Analytical Collider
    addSocket('tile_center', animGroup, [0, L.shellCenterY + L.domeH * 0.75, L.shellCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status'],
        provides: 'prop_small'
    });
    addSocket('front_entry', animGroup, [0, L.moundH * 0.45, L.rPlinth * 0.92], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, { name: 'col_sand_dollar_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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