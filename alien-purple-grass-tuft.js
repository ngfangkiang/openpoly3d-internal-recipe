// Asset: alien_purple_grass_tuft | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bioluminescent alien purple grass tuft with layered moss mound, faceted pebbles, and optional glowing spore pods.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'alien_purple_grass_tuft',
    name: 'Alien Purple Grass Tuft',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['alien', 'grass', 'tuft', 'foliage', 'purple', 'exoplanet', 'bioluminescent', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_spore', options: ['amethyst_spore', 'nebula_magenta', 'void_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tuftSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        bladeCount: { type: 'number', group: 'structure', default: 12, min: 7, max: 16, step: 1 },
        hasSporePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Spore Tuft',
            values: { colorway: 'amethyst_spore', accentColor: '', tuftSpread: 1.0, bladeCount: 12, hasSporePods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Sprout Patch',
            values: { colorway: 'amethyst_spore', accentColor: '', tuftSpread: 0.75, bladeCount: 7, hasSporePods: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Lush Nebula Cluster',
            values: { colorway: 'nebula_magenta', accentColor: '', tuftSpread: 1.35, bladeCount: 16, hasSporePods: true, nightMode: false, scale: 1.30 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'void_indigo', accentColor: '#00E5FF', tuftSpread: 1.05, bladeCount: 13, hasSporePods: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Wild Blades',
            values: { colorway: 'nebula_magenta', accentColor: '#FF3B6B', tuftSpread: 1.20, bladeCount: 10, hasSporePods: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_glow_mushroom_cluster', 'alien_crystal_outcrop', 'alien_fern_frond_bush', 'alien_spore_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_spore', 'nebula_magenta', 'void_indigo'], 'amethyst_spore');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tuftSpread = clamp(options.tuftSpread, 0.75, 1.35, 1.0);
    const bladeCount = clampInt(options.bladeCount, 7, 16, 12);
    const hasSporePods = options.hasSporePods !== undefined ? Boolean(options.hasSporePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ colorway, accentColor, tuftSpread, bladeCount, hasSporePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_spore: {
            soil: '#3B304D', pebble: '#5D5173', moss: '#4C2869',
            bladePrimary: '#7B3FA8', bladeSecondary: '#A858DB', calyx: '#3A1C54',
            fringeBase: '#4C246E', fringeTip: '#B86BE8', glow: '#00E5FF'
        },
        nebula_magenta: {
            soil: '#402B47', pebble: '#6B4E73', moss: '#5C2258',
            bladePrimary: '#9B358F', bladeSecondary: '#D65EB8', calyx: '#471843',
            fringeBase: '#5E1E59', fringeTip: '#EC7AD1', glow: '#FF3B6B'
        },
        void_indigo: {
            soil: '#2A2842', pebble: '#4B4A6E', moss: '#322966',
            bladePrimary: '#5643A8', bladeSecondary: '#806CE0', calyx: '#261C54',
            fringeBase: '#332470', fringeTip: '#9A88F2', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_spore;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tuftSpread,
        bladeCount,
        rMound: 0.36 * S * (0.85 + 0.15 * tuftSpread),
        moundH: 0.14 * S,
        bladeHeight: 0.56 * S,
        bladeRadius: 0.036 * S,
        spreadRadius: 0.34 * S * tuftSpread,
        sporeHeight: 0.72 * S,
        rSporeBulb: 0.056 * S
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.45, aoTop: 1.0
    });
    const matPebble = makeMat('mat_alien_pebble', 'stone_mineral', {
        color: pal.pebble, roughness: 0.86, metalness: 0.04, microKind: 'stone',
        aoBottom: 0.52, aoTop: 1.04
    });
    const matMoss = makeMat('mat_alien_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, microKind: 'hide_wrinkle',
        aoBottom: 0.50, aoTop: 1.02
    });
    const matBladePrimary = makeMat('mat_grass_primary', 'primary_surface', {
        color: pal.bladePrimary, roughness: 0.44, metalness: 0.04,
        aoBottom: 0.48, aoTop: 1.06
    });
    const matBladeSecondary = makeMat('mat_grass_secondary', 'secondary_trim', {
        color: pal.bladeSecondary, roughness: 0.40, metalness: 0.06,
        aoBottom: 0.52, aoTop: 1.08
    });
    const matCalyx = makeMat('mat_spore_calyx', 'secondary_trim', {
        color: pal.calyx, roughness: 0.48, metalness: 0.08,
        aoBottom: 0.54, aoTop: 1.04
    });
    const matFringe = makeMat('mat_grass_fringe', 'cloth_accent', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 41, baseColor: pal.fringeBase, tipColor: pal.fringeTip }),
        alphaTest: 0.35, depthWrite: true, side: THREE.DoubleSide,
        roughness: 0.64, metalness: 0.02, aoBottom: 0.48, aoTop: 1.04
    });
    const matSporeGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_spore;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_pebble) matByName.mat_alien_pebble.color.set(p.pebble);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_grass_primary) matByName.mat_grass_primary.color.set(p.bladePrimary);
        if (matByName.mat_grass_secondary) matByName.mat_grass_secondary.color.set(p.bladeSecondary);
        if (matByName.mat_spore_calyx) matByName.mat_spore_calyx.color.set(p.calyx);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.28);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    const baseGroup = [];

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 16, hSeg: 12, amp: 0.09, freq: 2.2,
        scaleX: 1.12, scaleY: 0.36, scaleZ: 1.06, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('tuft_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.52, 0);
    animGroup.add(soilMound);
    baseGroup.push(soilMound);

    const mossPads = [
        { ang: 0.4, dist: 0.34, r: 0.16, sx: 1.25, sy: 0.42, sz: 1.05, seed: 21 },
        { ang: 2.55, dist: 0.32, r: 0.15, sx: 1.15, sy: 0.45, sz: 1.18, seed: 22 },
        { ang: 4.55, dist: 0.30, r: 0.14, sx: 1.20, sy: 0.40, sz: 1.10, seed: 23 }
    ];
    for (let i = 0; i < mossPads.length; i++) {
        const mp = mossPads[i];
        const padGeo = makeSmoothBlob(mp.r * S, {
            wSeg: 12, hSeg: 10, amp: 0.11, scaleX: mp.sx, scaleY: mp.sy, scaleZ: mp.sz, seed: mp.seed
        });
        const pad = makeMesh(`alien_moss_pad_${i + 1}`, padGeo, matMoss);
        pad.position.set(
            Math.cos(mp.ang) * L.rMound * mp.dist,
            L.moundH * 0.72,
            Math.sin(mp.ang) * L.rMound * mp.dist
        );
        pad.rotation.y = mp.ang + (rand() - 0.5) * 0.3;
        animGroup.add(pad);
        baseGroup.push(pad);
    }

    const pebbleSpecs = [
        { ang: 0.85, dist: 0.78, r: 0.072, sx: 1.25, sy: 0.68, sz: 1.0, seed: 31 },
        { ang: 2.35, dist: 0.80, r: 0.058, sx: 1.10, sy: 0.62, sz: 1.20, seed: 32 },
        { ang: 3.95, dist: 0.76, r: 0.066, sx: 1.30, sy: 0.64, sz: 0.92, seed: 33 },
        { ang: 5.40, dist: 0.82, r: 0.052, sx: 1.08, sy: 0.72, sz: 1.12, seed: 34 }
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const pb = pebbleSpecs[i];
        const rawPeb = makeSmoothBlob(pb.r * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: pb.seed
        });
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(rawPeb), 0.12, 0.25);
        const pebble = makeMesh(`exo_pebble_${i + 1}`, pebGeo, matPebble);
        pebble.position.set(
            Math.cos(pb.ang) * L.rMound * pb.dist,
            L.moundH * 0.42 + pb.r * S * pb.sy * 0.35,
            Math.sin(pb.ang) * L.rMound * pb.dist
        );
        pebble.rotation.set((rand() - 0.5) * 0.14, pb.ang + 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(pebble);
        baseGroup.push(pebble);
    }

    const fringeClump = markNamedPart(makeGroundFoliageClump('alien_grass_fringe', matFringe, {
        blades: 7, width: L.rMound * 1.45, height: L.bladeHeight * 0.46, tiltDeg: 20, shadow: true
    }));
    fringeClump.position.set(0, L.moundH * 0.62, 0);
    animGroup.add(fringeClump);

    const buildCurvedBlade = (name, ang, baseDist, height, reach, rBase, mat, twistDeg) => {
        const dx = Math.cos(ang), dz = Math.sin(ang);
        const bx = dx * baseDist;
        const bz = dz * baseDist;
        const baseY = L.moundH * 0.48;
        const sideSway = (rand() - 0.5) * 0.07 * S;
        const px = -dz, pz = dx;
        const pts = [
            [bx, baseY, bz],
            [bx + dx * reach * 0.18 + px * sideSway * 0.3, baseY + height * 0.34, bz + dz * reach * 0.18 + pz * sideSway * 0.3],
            [bx + dx * reach * 0.55 + px * sideSway * 0.7, baseY + height * 0.74, bz + dz * reach * 0.55 + pz * sideSway * 0.7],
            [bx + dx * reach * 0.88 + px * sideSway, baseY + height * 0.96, bz + dz * reach * 0.88 + pz * sideSway],
            [bx + dx * reach * 1.06 + px * sideSway * 1.1, baseY + height * 0.86, bz + dz * reach * 1.06 + pz * sideSway * 1.1]
        ];
        const radii = [rBase * 1.08, rBase * 0.96, rBase * 0.72, rBase * 0.36, rBase * 0.08];
        const bladeGeo = makeTaperedTube(pts, radii, 10, 6, {
            profile: 'ribbon',
            aspect: 2.35,
            normalHint: [dx, 0.35, dz],
            twistDeg
        });
        const mesh = makeMesh(name, bladeGeo, mat);
        animGroup.add(mesh);
        return mesh;
    };

    for (let i = 0; i < L.bladeCount; i++) {
        const tier = i % 3;
        const ang = (i / L.bladeCount) * Math.PI * 2 + (rand() - 0.5) * 0.28;
        const isHeroTall = i === 0 || i === Math.floor(L.bladeCount * 0.45);
        const hMul = isHeroTall ? 1.18 : (tier === 0 ? 1.04 : tier === 1 ? 0.86 : 0.72);
        const reachMul = tier === 0 ? 1.05 : tier === 1 ? 0.92 : 0.76;
        const baseDist = L.rMound * (0.14 + tier * 0.13);
        const mat = tier === 2 ? matBladeSecondary : matBladePrimary;
        const blade = buildCurvedBlade(
            `alien_grass_blade_${i + 1}`,
            ang,
            baseDist,
            L.bladeHeight * hMul * (0.94 + rand() * 0.12),
            L.spreadRadius * reachMul * (0.90 + rand() * 0.18),
            L.bladeRadius * (tier === 0 ? 1.05 : 0.88),
            mat,
            (rand() - 0.5) * 28
        );
        if (i === 0) markNamedPart(blade);
    }

    const innerShootCount = 4;
    for (let j = 0; j < innerShootCount; j++) {
        const ang = (j / innerShootCount) * Math.PI * 2 + 0.42 + (rand() - 0.5) * 0.25;
        const shoot = buildCurvedBlade(
            `alien_inner_shoot_${j + 1}`,
            ang,
            L.rMound * 0.08,
            L.bladeHeight * (0.82 + (j === 0 ? 0.22 : 0.08 * rand())),
            L.spreadRadius * 0.42,
            L.bladeRadius * 0.78,
            matBladeSecondary,
            (rand() - 0.5) * 18
        );
        if (j === 0) markNamedPart(shoot);
    }

    if (hasSporePods) {
        const sporeSpecs = [
            { ang: 0.62, dist: 0.16, hMul: 1.06, reachMul: 0.52, rScale: 1.12 },
            { ang: 2.68, dist: 0.22, hMul: 0.84, reachMul: 0.64, rScale: 0.92 },
            { ang: 4.55, dist: 0.20, hMul: 0.74, reachMul: 0.58, rScale: 0.84 }
        ];
        const bulbProfile = [
            [0, -0.055 * S],
            [0.030 * S, -0.042 * S],
            [0.056 * S, -0.008 * S],
            [0.052 * S, 0.032 * S],
            [0.028 * S, 0.062 * S],
            [0, 0.074 * S]
        ];
        const calyxProfile = [
            [0, -0.036 * S],
            [0.022 * S, -0.028 * S],
            [0.046 * S, -0.004 * S],
            [0.058 * S, 0.018 * S],
            [0.036 * S, 0.022 * S],
            [0, 0.004 * S]
        ];
        const bulbBaseGeo = makeLatheProfile(bulbProfile, 12);
        const calyxBaseGeo = makeLatheProfile(calyxProfile, 10);

        for (let k = 0; k < sporeSpecs.length; k++) {
            const sp = sporeSpecs[k];
            const dx = Math.cos(sp.ang), dz = Math.sin(sp.ang);
            const bx = dx * L.rMound * sp.dist;
            const bz = dz * L.rMound * sp.dist;
            const by = L.moundH * 0.50;
            const sh = L.sporeHeight * sp.hMul;
            const sr = L.spreadRadius * sp.reachMul;
            const tipX = bx + dx * sr;
            const tipY = by + sh * 0.88;
            const tipZ = bz + dz * sr;

            const stalkPts = [
                [bx, by, bz],
                [bx + dx * sr * 0.16, by + sh * 0.36, bz + dz * sr * 0.16],
                [bx + dx * sr * 0.54, by + sh * 0.78, bz + dz * sr * 0.54],
                [bx + dx * sr * 0.88, by + sh * 0.96, bz + dz * sr * 0.88],
                [tipX, tipY, tipZ]
            ];
            const stalkGeo = makeTaperedTube(stalkPts, [0.020 * S, 0.017 * S, 0.014 * S, 0.012 * S, 0.011 * S], 10, 6);
            const stalk = makeMesh(`alien_spore_stalk_${k + 1}`, stalkGeo, matCalyx);
            animGroup.add(stalk);

            const calyx = makeMesh(`alien_spore_calyx_${k + 1}`, calyxBaseGeo, matCalyx);
            calyx.position.set(tipX, tipY - 0.012 * S, tipZ);
            calyx.scale.setScalar(sp.rScale);
            calyx.rotation.set(dz * 0.32, sp.ang, -dx * 0.32);
            animGroup.add(calyx);

            const bulb = makeMesh(`alien_spore_bulb_${k + 1}`, bulbBaseGeo, matSporeGlow, false);
            bulb.position.set(tipX + dx * 0.010 * S, tipY + 0.018 * S, tipZ + dz * 0.010 * S);
            bulb.scale.setScalar(sp.rScale);
            bulb.rotation.set(dz * 0.32, sp.ang, -dx * 0.32);
            if (k === 0) markNamedPart(bulb);
            animGroup.add(bulb);
        }
        bulbBaseGeo.dispose();
        calyxBaseGeo.dispose();

        const crystalProfile = [
            [0, 0],
            [0.036 * S, 0.02 * S],
            [0.032 * S, 0.11 * S],
            [0.018 * S, 0.16 * S],
            [0, 0.19 * S]
        ];
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)), 0.14, 0.25);
        const crystalPos = [
            { x: L.rMound * 0.44, z: L.rMound * 0.34, rx: 0.22, ry: 0.4, rz: -0.26, sc: 1.0 },
            { x: L.rMound * 0.56, z: L.rMound * 0.20, rx: 0.18, ry: 1.3, rz: -0.40, sc: 0.74 }
        ];
        for (let c = 0; c < crystalPos.length; c++) {
            const cp = crystalPos[c];
            const crys = makeMesh(`alien_micro_crystal_${c + 1}`, crystalGeo, matSporeGlow, false);
            crys.position.set(cp.x, L.moundH * 0.46, cp.z);
            crys.rotation.set(cp.rx, cp.ry, cp.rz);
            crys.scale.setScalar(cp.sc);
            if (c === 0) markNamedPart(crys);
            animGroup.add(crys);
        }
        crystalGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.moundH * 0.85, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound * 1.08], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_tuft_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_tuft_foliage', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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