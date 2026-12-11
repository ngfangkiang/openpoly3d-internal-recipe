// Asset: beach_seashell | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi coastal beach seashell diorama with fluted scallop valve, spiral conch, starfish, coral sprig & luminous pearl.

export const meta = {
    id: 'beach_seashell',
    name: 'Beach Seashell',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['coastal_scatter', 'bioluminescent_pearl', 'equippable_sockets'],
    sceneTags: ['seashell', 'beach', 'tropical', 'coastal', 'shell', 'pearl', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coral_sunset', options: ['coral_sunset', 'pearl_lagoon', 'amber_conch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellSpan: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        hasCompanionCluster: { type: 'boolean', group: 'structure', default: true },
        hasPearlAndBarnacles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coral Sunset Scallop', values: { colorway: 'coral_sunset', accentColor: '', shellSpan: 0.78, hasCompanionCluster: true, hasPearlAndBarnacles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lone Tide Scallop', values: { colorway: 'coral_sunset', accentColor: '', shellSpan: 0.62, hasCompanionCluster: false, hasPearlAndBarnacles: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Lagoon Cluster', values: { colorway: 'amber_conch', accentColor: '', shellSpan: 0.94, hasCompanionCluster: true, hasPearlAndBarnacles: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Pearl Tide', values: { colorway: 'pearl_lagoon', accentColor: '#00E5FF', shellSpan: 0.78, hasCompanionCluster: true, hasPearlAndBarnacles: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Reef Shell Bed', values: { colorway: 'pearl_lagoon', accentColor: '#FF9E2C', shellSpan: 0.86, hasCompanionCluster: true, hasPearlAndBarnacles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'coastal_driftwood_arch', 'lagoon_coral_reef', 'beach_starfish_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coral_sunset', 'pearl_lagoon', 'amber_conch'], 'coral_sunset');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellSpan = clamp(options.shellSpan, 0.62, 0.94, 0.78);
    const hasCompanionCluster = options.hasCompanionCluster !== undefined ? Boolean(options.hasCompanionCluster) : true;
    const hasPearlAndBarnacles = options.hasPearlAndBarnacles !== undefined ? Boolean(options.hasPearlAndBarnacles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shellSpan, hasCompanionCluster, hasPearlAndBarnacles, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        coral_sunset: {
            shellOuter: '#F4A688', shellRib: '#FFF3E4', nacre: '#FCE5DC',
            conch: '#E58A6E', starfish: '#E85D5A', coral: '#D96B78',
            sand: '#E2C285', wetSand: '#C9A469', stone: '#7C858F',
            kelp: '#3D8C62', seaGlass: '#68D8C8', glow: '#FFF0C2'
        },
        pearl_lagoon: {
            shellOuter: '#9AD4D6', shellRib: '#EEF8FA', nacre: '#DFF6F8',
            conch: '#E8B89A', starfish: '#F29F58', coral: '#E38498',
            sand: '#E7CFA0', wetSand: '#CEB07C', stone: '#73828E',
            kelp: '#2E7D63', seaGlass: '#56CFE1', glow: '#00E5FF'
        },
        amber_conch: {
            shellOuter: '#E3A45B', shellRib: '#FFF4DC', nacre: '#F7E7C6',
            conch: '#C86D4B', starfish: '#D94F4F', coral: '#E07B53',
            sand: '#DEC082', wetSand: '#BE9B5E', stone: '#7A7972',
            kelp: '#498A54', seaGlass: '#72D4B0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coral_sunset;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: (shellSpan * 0.66 + 0.08) * S,
        plinthH: 0.13 * S,
        rimH: 0.042 * S,
        shellW: shellSpan * 0.72 * S,
        shellD: shellSpan * 0.64 * S,
        shellThick: 0.036 * S,
        shellTiltX: -0.76,
        rPearl: 0.072 * S,
        rTideStone: 0.095 * S,
        hasCompanionCluster,
        hasPearlAndBarnacles
    });

    const matSand = makeMat('mat_beach_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.01 });
    const matWetSand = makeMat('mat_beach_wet_sand', 'stone_mineral', { color: pal.wetSand, roughness: 0.72, metalness: 0.04 });
    const matShellOuter = makeMat('mat_shell_outer', 'primary_surface', { color: pal.shellOuter, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matShellRib = makeMat('mat_shell_rib', 'secondary_trim', { color: pal.shellRib, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone' });
    const matNacre = makeMat('mat_shell_nacre', 'glass_clear', { color: pal.nacre, roughness: 0.14, metalness: 0.24, hdrMetalness: 0.54, clearcoat: 0.55, clearcoatRoughness: 0.16 });
    const matConch = makeMat('mat_conch_shell', 'cloth_accent', { color: pal.conch, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matStarfish = makeMat('mat_starfish_body', 'organic_skin', { color: pal.starfish, roughness: 0.56, metalness: 0.02 });
    const matCoral = makeMat('mat_coral_sprig', 'wood_natural', { color: pal.coral, roughness: 0.78, metalness: 0.02 });
    const matKelp = makeMat('mat_beach_kelp', 'primary_surface', { color: pal.kelp, roughness: 0.36, metalness: 0.04 });
    const matPebble = makeMat('mat_beach_pebble', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.02 });
    const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', { color: '#DCE2E6', roughness: 0.86, metalness: 0.02 });
    const matSeaGlass = makeMat('mat_sea_glass', 'glass_clear', { color: pal.seaGlass, roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.78, depthWrite: false });
    const matPearl = makeMat('mat_pearl_core', 'emissive_core', {
        color: '#FFFDF7', roughness: 0.10, metalness: 0.22, hdrMetalness: 0.48,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coral_sunset;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beach_sand) matByName.mat_beach_sand.color.set(p.sand);
        if (matByName.mat_beach_wet_sand) matByName.mat_beach_wet_sand.color.set(p.wetSand);
        if (matByName.mat_shell_outer) matByName.mat_shell_outer.color.set(p.shellOuter);
        if (matByName.mat_shell_rib) matByName.mat_shell_rib.color.set(p.shellRib);
        if (matByName.mat_shell_nacre) matByName.mat_shell_nacre.color.set(p.nacre);
        if (matByName.mat_conch_shell) matByName.mat_conch_shell.color.set(p.conch);
        if (matByName.mat_starfish_body) matByName.mat_starfish_body.color.set(p.starfish);
        if (matByName.mat_coral_sprig) matByName.mat_coral_sprig.color.set(p.coral);
        if (matByName.mat_beach_kelp) matByName.mat_beach_kelp.color.set(p.kelp);
        if (matByName.mat_beach_pebble) matByName.mat_beach_pebble.color.set(p.stone);
        if (matByName.mat_sea_glass) matByName.mat_sea_glass.color.set(p.seaGlass);
        if (matByName.mat_pearl_core) {
            setDayEmissive(matByName.mat_pearl_core, g, 0.18);
            setNightEmissive(matByName.mat_pearl_core, g, 1.45);
        }
    });

    // 1. Sculpted miniature beach sand plinth + wet shoreline step
    const wetRimPts = [
        [0, 0],
        [L.rPlinth * 1.04, 0],
        [L.rPlinth * 1.07, L.rimH * 0.45],
        [L.rPlinth * 1.01, L.rimH],
        [0, L.rimH]
    ];
    const wetRim = markNamedPart(makeMesh('beach_tide_rim', makeLatheProfile(wetRimPts, lodSeg(24, 16), [1.06, 1.0, 0.96]), matWetSand));
    wetRim.position.set(0, 0, 0);
    animGroup.add(wetRim);

    const sandMoundPts = [
        [0, L.rimH * 0.55],
        [L.rPlinth * 0.96, L.rimH * 0.55],
        [L.rPlinth * 0.92, L.plinthH * 0.72],
        [L.rPlinth * 0.62, L.plinthH * 0.98],
        [L.rPlinth * 0.24, L.plinthH * 1.05],
        [0, L.plinthH * 1.06]
    ];
    const sandMound = markNamedPart(makeMesh('beach_sand_mound', makeLatheProfile(sandMoundPts, lodSeg(24, 16), [1.05, 1.0, 0.95]), matSand));
    sandMound.position.set(0, 0, 0);
    animGroup.add(sandMound);

    for (const [ri, zOff, rArc, rad] of [[1, 0.14 * S, L.rPlinth * 0.58, 0.015 * S], [2, -0.18 * S, L.rPlinth * 0.52, 0.013 * S]]) {
        const ripPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = -1 + (k / 6) * 2;
            const rx = u * rArc * 0.78;
            const rz = zOff + Math.sin(u * Math.PI * 0.6) * 0.06 * S;
            const ry = L.plinthH * (0.92 - 0.14 * u * u);
            ripPts.push([rx, ry, rz]);
        }
        const rip = makeMesh(`beach_sand_ripple_${ri}`, makeTaperedTube(ripPts, [rad * 0.35, rad, rad * 0.95, rad * 0.35], lodSeg(14, 8), lodSeg(7, 5)), matSand);
        animGroup.add(rip);
    }

    // 2. Hero Fluted Scallop Shell (curved concave cup + 7 dorsal ribs + hinge ears + umbo + glossy nacre)
    const shellGroup = makeGroup('hero_scallop_shell');
    shellGroup.position.set(0, L.plinthH + L.shellD * 0.26, -0.02 * S);
    shellGroup.rotation.set(L.shellTiltX, 0.12, -0.06);
    animGroup.add(shellGroup);

    const shellDish = markNamedPart(makeMesh(
        'scallop_valve_main',
        makeCurvedPatch(L.shellW, L.shellD, L.shellThick, -0.78, -0.58, { segX: lodSeg(18, 12), segY: lodSeg(14, 10), oval: 0.74 }),
        matShellOuter
    ));
    shellGroup.add(shellDish);

    const nacreLiner = markNamedPart(makeMesh(
        'scallop_nacre_liner',
        makeCurvedPatch(L.shellW * 0.84, L.shellD * 0.82, 0.014 * S, -0.76, -0.56, { segX: lodSeg(14, 10), segY: lodSeg(12, 8), oval: 0.76 }),
        matNacre
    ));
    nacreLiner.position.set(0, 0.015 * S, 0.018 * S);
    shellGroup.add(nacreLiner);

    const umboY = -L.shellD * 0.44;
    const umboDome = markNamedPart(makeMesh('scallop_umbo_dome', makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.32, scaleY: 0.95, scaleZ: 0.92, seed: 11 }), matShellRib));
    umboDome.position.set(0, umboY, -0.014 * S);
    shellGroup.add(umboDome);

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.078 * S, 0.044 * S, 0.016 * S, 2, 2.35, 0.78));
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`scallop_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matShellOuter);
        ear.position.set(sgn * (L.shellW * 0.24), umboY + 0.018 * S, -0.008 * S);
        ear.rotation.set(0.08, sgn * 0.14, -sgn * 0.26);
        shellGroup.add(ear);
    }
    earGeo.dispose();

    const ribCount = 7;
    for (let i = 0; i < ribCount; i++) {
        const frac = (i / (ribCount - 1)) * 2 - 1;
        const ang = frac * 0.92;
        const ribLen = L.shellD * (0.86 - 0.12 * frac * frac);
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const rx = Math.sin(ang) * ribLen * t * 0.96;
            const ry = umboY + Math.cos(ang) * ribLen * t;
            const nx = rx / (L.shellW * 0.5);
            const ny = ry / (L.shellD * 0.5);
            const rz = (0.115 * nx * nx + 0.085 * ny * ny) * L.shellW - 0.022 * S;
            pts.push([rx, ry, rz]);
        }
        const rBase = 0.014 * S;
        const rTip = (0.028 - 0.004 * Math.abs(frac)) * S;
        const rib = makeMesh(
            `scallop_rib_${i + 1}`,
            makeTaperedTube(pts, [rBase, rTip * 0.75, rTip * 0.95, rTip, rTip * 0.78], lodSeg(12, 8), lodSeg(8, 6)),
            i % 2 === 0 ? matShellRib : matShellOuter
        );
        shellGroup.add(rib);
    }

    const growthPts = [];
    for (let k = 0; k <= 8; k++) {
        const u = -1 + (k / 8) * 2;
        const ang = u * 0.88;
        const radBand = L.shellD * 0.54;
        const gx = Math.sin(ang) * radBand * 0.96;
        const gy = umboY + Math.cos(ang) * radBand;
        const nx = gx / (L.shellW * 0.5);
        const ny = gy / (L.shellD * 0.5);
        const gz = (0.115 * nx * nx + 0.085 * ny * ny) * L.shellW - 0.032 * S;
        growthPts.push([gx, gy, gz]);
    }
    const growthBand = makeMesh('scallop_growth_band', makeTaperedTube(growthPts, 0.014 * S, lodSeg(16, 10), lodSeg(7, 5)), matShellRib);
    shellGroup.add(growthBand);

    // 3. Always-present coastal pebbles, compass tide-stone & glossy kelp fronds
    const tideStonePts = [
        [0, 0],
        [L.rTideStone * 0.92, 0],
        [L.rTideStone * 1.04, 0.024 * S],
        [L.rTideStone * 0.98, 0.048 * S],
        [0, 0.050 * S]
    ];
    const tideStone = markNamedPart(makeMesh('beach_tide_stone', makeLatheProfile(tideStonePts, lodSeg(18, 12)), matPebble));
    tideStone.position.set(L.rPlinth * 0.52, L.plinthH * 0.64, L.rPlinth * 0.36);
    animGroup.add(tideStone);

    const compassDecalMat = makeCanvasDecal('mat_tide_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.stone, primaryColor: pal.shellRib, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('tide_stone_compass_decal', tideStone, compassDecalMat, [L.rTideStone * 1.56, L.rTideStone * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    for (const [pi, px, pz, pr, sx, sy, sz] of [
        [1, -L.rPlinth * 0.52, L.rPlinth * 0.44, 0.048 * S, 1.25, 0.68, 1.05],
        [2, L.rPlinth * 0.60, -L.rPlinth * 0.24, 0.042 * S, 1.15, 0.72, 1.20],
        [3, -L.rPlinth * 0.24, -L.rPlinth * 0.56, 0.052 * S, 1.30, 0.64, 0.95]
    ]) {
        const peb = makeMesh(`beach_pebble_${pi}`, makeSmoothBlob(pr, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + pi }), matPebble);
        peb.position.set(px, L.plinthH * 0.72, pz);
        peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }

    for (const [ki, kx, kz, rotY] of [[1, L.rPlinth * 0.36, -L.rPlinth * 0.44, 0.55], [2, -L.rPlinth * 0.48, -L.rPlinth * 0.26, -1.15]]) {
        const kelpPts = [
            [0, 0, 0],
            [0.06 * S, 0.025 * S, 0.05 * S],
            [0.14 * S, 0.018 * S, 0.12 * S],
            [0.21 * S, 0.006 * S, 0.18 * S]
        ];
        const kelp = makeMesh(
            `beach_kelp_${ki}`,
            makeTaperedTube(kelpPts, [0.012 * S, 0.020 * S, 0.016 * S, 0.005 * S], lodSeg(12, 8), lodSeg(6, 4), { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] }),
            matKelp
        );
        kelp.position.set(kx, L.plinthH * 0.76, kz);
        kelp.rotation.y = rotY;
        animGroup.add(kelp);
    }

    // 4. Structure Knob 1: Asymmetric Companion Cluster (Spiral Conch + Vinyl Starfish + Porous Coral Sprig)
    if (hasCompanionCluster) {
        const conchGroup = makeGroup('companion_conch_shell');
        conchGroup.position.set(-L.rPlinth * 0.44, L.plinthH * 0.96, L.rPlinth * 0.16);
        conchGroup.rotation.set(0.22, -0.62, -1.18);
        animGroup.add(conchGroup);

        const conchPts = [
            [0, 0],
            [0.052 * S, 0.018 * S],
            [0.078 * S, 0.068 * S],
            [0.062 * S, 0.118 * S],
            [0.048 * S, 0.145 * S],
            [0.036 * S, 0.188 * S],
            [0.022 * S, 0.224 * S],
            [0.009 * S, 0.252 * S],
            [0, 0.264 * S]
        ];
        const conchBody = markNamedPart(makeMesh('conch_spiral_body', makeLatheProfile(conchPts, lodSeg(18, 12)), matConch));
        conchGroup.add(conchBody);

        for (const [wi, wy, wr] of [[1, 0.078 * S, 0.079 * S], [2, 0.142 * S, 0.052 * S], [3, 0.194 * S, 0.034 * S]]) {
            const whorlPts = [];
            for (let k = 0; k <= 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                whorlPts.push([Math.cos(a) * wr, wy + (k / 12) * 0.012 * S, Math.sin(a) * wr]);
            }
            const whorl = makeMesh(`conch_whorl_ridge_${wi}`, makeTaperedTube(whorlPts, 0.011 * S, lodSeg(14, 10), lodSeg(6, 5), { closed: true }), matShellRib);
            conchGroup.add(whorl);
        }

        const conchLip = makeMesh('conch_aperture_lip', makeCurvedPatch(0.088 * S, 0.115 * S, 0.014 * S, -0.9, -0.5, { segX: 10, segY: 8, oval: 0.7 }), matNacre);
        conchLip.position.set(0, 0.068 * S, 0.064 * S);
        conchGroup.add(conchLip);

        // Chunky vinyl starfish on front-left sand slope
        const starGroup = makeGroup('companion_starfish');
        starGroup.position.set(L.rPlinth * 0.24, L.plinthH * 0.94, L.rPlinth * 0.46);
        starGroup.rotation.set(0.24, 0.35, -0.14);
        animGroup.add(starGroup);

        const starCore = markNamedPart(makeMesh('starfish_core', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 31 }), matStarfish));
        starGroup.add(starCore);

        for (let armIdx = 0; armIdx < 5; armIdx++) {
            const a = (armIdx / 5) * Math.PI * 2;
            const armLen = 0.115 * S;
            const armPts = [
                [Math.cos(a) * 0.022 * S, 0.008 * S, Math.sin(a) * 0.022 * S],
                [Math.cos(a) * armLen * 0.52, 0.004 * S, Math.sin(a) * armLen * 0.52],
                [Math.cos(a) * armLen, -0.012 * S, Math.sin(a) * armLen]
            ];
            const arm = makeMesh(`starfish_arm_${armIdx + 1}`, makeTaperedTube(armPts, [0.026 * S, 0.018 * S, 0.009 * S], 8, 6), matStarfish);
            starGroup.add(arm);
        }

        // Branching porous coral sprig on back-right sand bank
        const coralGeo = makeImplicitBlob([
            { op: 'add', a: [0, 0, 0], b: [0, 0.12 * S, 0], r: 0.030 * S },
            { op: 'add', a: [0, 0.07 * S, 0], b: [0.075 * S, 0.18 * S, 0.02 * S], r: 0.024 * S },
            { op: 'add', a: [0, 0.09 * S, 0], b: [-0.068 * S, 0.19 * S, -0.025 * S], r: 0.023 * S },
            { op: 'add', a: [0.04 * S, 0.12 * S, 0.01 * S], b: [0.015 * S, 0.23 * S, -0.03 * S], r: 0.020 * S }
        ], { resolution: 20, blend: 0.032 * S, noiseAmp: 0.007 * S, noiseFreq: 11, seed: 42 });
        const coralMesh = markNamedPart(makeMesh('coral_sprig_cluster', coralGeo, matCoral));
        coralMesh.position.set(-L.rPlinth * 0.36, L.plinthH * 0.72, -L.rPlinth * 0.44);
        coralMesh.rotation.y = 0.45;
        animGroup.add(coralMesh);
    }

    // 5. Structure Knob 2: Luminous Pearl Core + Barnacles + Tumbled Sea-Glass
    if (hasPearlAndBarnacles) {
        const pearlCushion = makeMesh('scallop_pearl_cushion', makeSmoothBlob(L.rPearl * 1.18, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.15, seed: 51 }), matSand);
        pearlCushion.position.set(0, -0.03 * S, 0.046 * S);
        pearlCushion.rotation.x = Math.PI * 0.5;
        shellGroup.add(pearlCushion);

        const pearlOrb = markNamedPart(makeMesh('scallop_pearl_orb', makeSmoothBlob(L.rPearl, { wSeg: 16, hSeg: 14, amp: 0.012, seed: 55 }), matPearl));
        pearlOrb.position.set(0, -0.01 * S, 0.078 * S);
        shellGroup.add(pearlOrb);

        const barnaclePts = [
            [0, 0],
            [0.024 * S, 0],
            [0.019 * S, 0.022 * S],
            [0.012 * S, 0.030 * S],
            [0, 0.024 * S]
        ];
        const barnacleGeo = makeLatheProfile(barnaclePts, lodSeg(10, 7));
        for (const [bi, bx, by, bz, bs, rx, rz] of [
            [1, L.shellW * 0.16, umboY + 0.06 * S, -0.026 * S, 1.0, -1.25, 0.22],
            [2, L.shellW * 0.22, umboY + 0.09 * S, -0.022 * S, 0.78, -1.18, 0.35],
            [3, -L.shellW * 0.18, umboY + 0.05 * S, -0.026 * S, 0.88, -1.22, -0.28]
        ]) {
            const barn = makeMesh(`shell_barnacle_${bi}`, barnacleGeo, matBarnacle);
            barn.position.set(bx, by, bz);
            barn.scale.setScalar(bs);
            barn.rotation.set(rx, 0, rz);
            shellGroup.add(barn);
        }
        barnacleGeo.dispose();

        for (const [gi, gx, gz, gyRot] of [[1, -L.rPlinth * 0.16, L.rPlinth * 0.56, 0.4], [2, L.rPlinth * 0.56, L.rPlinth * 0.06, -0.9]]) {
            const glassGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.034 * S, { wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.92, seed: 60 + gi })));
            const seaGlass = makeMesh(`beach_sea_glass_${gi}`, glassGeo, matSeaGlass, false);
            seaGlass.position.set(gx, L.plinthH * 0.78, gz);
            seaGlass.rotation.set(0.12, gyRot, -0.08);
            animGroup.add(seaGlass);
        }
    }

    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('top_stack', shellGroup, [0, -0.01 * S, 0.082 * S], [0, 0, 0], { accepts: ['pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_beach_seashell_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}