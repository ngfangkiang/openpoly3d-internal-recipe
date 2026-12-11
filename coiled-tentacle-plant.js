// Asset: coiled_tentacle_plant | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alien coiled tentacle flora on mossy exoplanet plinth with spiral tendrils, suction nodules, calyx leaves & bioluminescent spore chalice.
export const meta = {
    id: 'coiled_tentacle_plant',
    name: 'Coiled Tentacle Plant',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'alien_scatter', 'night_glow'],
    sceneTags: ['plant', 'tentacle', 'alien', 'exoplanet', 'flora', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_violet', options: ['abyssal_violet', 'emerald_xeno', 'crimson_carnivore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTightness: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        tentacleCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSporePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Violet Hero', values: { colorway: 'abyssal_violet', accentColor: '', coilTightness: 1.0, tentacleCount: 4, hasSporePods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'emerald_xeno', accentColor: '', coilTightness: 0.7, tentacleCount: 3, hasSporePods: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Elder Xeno Bloom', values: { colorway: 'crimson_carnivore', accentColor: '', coilTightness: 1.3, tentacleCount: 5, hasSporePods: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'abyssal_violet', accentColor: '#00E5FF', coilTightness: 1.1, tentacleCount: 4, hasSporePods: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tight Spiral Cluster', values: { colorway: 'emerald_xeno', accentColor: '#FF9E2C', coilTightness: 1.4, tentacleCount: 5, hasSporePods: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['bioluminescent_spore_tree', 'alien_crystal_cluster', 'exoplanet_moss_boulder', 'carnivorous_pitcher_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_violet', 'emerald_xeno', 'crimson_carnivore'], 'abyssal_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTightness = clamp(options.coilTightness, 0.6, 1.4, 1.0);
    const tentacleCount = clampInt(options.tentacleCount, 3, 5, 4);
    const hasSporePods = options.hasSporePods !== undefined ? Boolean(options.hasSporePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTightness, tentacleCount, hasSporePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_violet: {
            soil: '#2F3A48', rock: '#485263', bark: '#4E3958',
            skin: '#6B428F', trim: '#C84C76', crystal: '#5FD8E8', glow: '#00E5FF'
        },
        emerald_xeno: {
            soil: '#34423B', rock: '#4F5C55', bark: '#4B5734',
            skin: '#2E8B63', trim: '#A8B83B', crystal: '#8FE6A8', glow: '#FF9E2C'
        },
        crimson_carnivore: {
            soil: '#3A3339', rock: '#554A52', bark: '#5E343C',
            skin: '#A62D49', trim: '#E0B979', crystal: '#F08CA8', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilTightness,
        tentacleCount,
        hasSporePods: hasSporePods ? 1 : 0,
        rPlinth: 0.72 * S,
        moundH: 0.24 * S,
        rimH: 0.11 * S,
        rBulb: 0.34 * S,
        bulbBaseY: 0.12 * S,
        bulbH: 0.42 * S,
        bulbTopY: 0.54 * S,
        crownHeight: 1.72 * S,
        rTentacleBase: 0.115 * S,
        rTentacleTip: 0.022 * S,
        rSucker: 0.036 * S,
        rChaliceCup: 0.16 * S,
        chaliceTopY: 0.92 * S,
        rSporeOrb: 0.095 * S
    });

    const matSoil = makeMat('mat_plant_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matRock = makeMat('mat_plant_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_plant_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matSkin = makeMat('mat_tentacle_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle',
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.04
    });
    const matTrim = makeMat('mat_tentacle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.06, microKind: 'scales'
    });
    const matCrystal = makeMat('mat_exo_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.14,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.65, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plant_soil) matByName.mat_plant_soil.color.set(p.soil);
        if (matByName.mat_plant_rock) matByName.mat_plant_rock.color.set(p.rock);
        if (matByName.mat_plant_bark) matByName.mat_plant_bark.color.set(p.bark);
        if (matByName.mat_tentacle_skin) matByName.mat_tentacle_skin.color.set(p.skin);
        if (matByName.mat_tentacle_trim) matByName.mat_tentacle_trim.color.set(p.trim);
        if (matByName.mat_exo_crystal) matByName.mat_exo_crystal.color.set(p.crystal);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.28);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // 1. Stepped exoplanet mineral plinth & organic soil mound (y >= 0)
    const rimGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.98, 0], [L.rPlinth, L.rimH * 0.45],
        [L.rPlinth * 0.94, L.rimH], [0, L.rimH]
    ], 20, null, 38);
    const plinthRim = markNamedPart(makeMesh('plinth_mineral_rim', rimGeo, matRock));
    animGroup.add(plinthRim);

    const moundGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rPlinth * 0.90, 0.02 * S], [L.rPlinth * 0.88, L.rimH * 0.95],
        [L.rPlinth * 0.72, L.moundH * 0.78], [L.rPlinth * 0.42, L.moundH * 0.98],
        [L.rPlinth * 0.16, L.moundH], [0, L.moundH]
    ], 20, null, 45);
    const soilMound = markNamedPart(makeMesh('plinth_soil_mound', moundGeo, matSoil));
    animGroup.add(soilMound);

    const evalMoundY = (rDist) => {
        const t = Math.min(1, Math.max(0, rDist / (L.rPlinth * 0.90)));
        return L.moundH * (1 - 0.58 * t * t);
    };

    // Asymmetric chiseled basal rocks embedded cleanly inside plinth footprint
    const rockSpecs = [
        [1, -0.44 * S, 0.26 * S, 0.15 * S, 1.25, 0.72, 1.05, 0.3],
        [2, 0.42 * S, -0.32 * S, 0.17 * S, 1.18, 0.78, 0.95, -0.5],
        [3, -0.22 * S, -0.46 * S, 0.13 * S, 1.15, 0.68, 1.10, 0.8]
    ];
    for (const [idx, rx, rz, rRad, sx, sy, sz, rotY] of rockSpecs) {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 31 + idx * 17
        })));
        const rMesh = makeMesh(`plinth_rock_${idx}`, rGeo, matRock);
        const surfY = evalMoundY(Math.hypot(rx, rz));
        rMesh.position.set(rx, Math.max(rRad * sy + 0.015 * S, surfY - 0.02 * S), rz);
        rMesh.rotation.set((rand() - 0.5) * 0.12, rotY, (rand() - 0.5) * 0.12);
        animGroup.add(rMesh);
    }

    // Flat-topped botanical specimen stone pad on front-left apron for unobstructed circular decal
    const padX = 0.34 * S, padZ = 0.38 * S;
    const padSurfY = evalMoundY(Math.hypot(padX, padZ));
    const rPadTop = 0.14 * S;
    const padGeo = makeLatheProfile([
        [0, 0], [rPadTop * 1.18, 0], [rPadTop * 1.12, 0.07 * S],
        [rPadTop, 0.095 * S], [0, 0.095 * S]
    ], 16, null, 34);
    const runePad = markNamedPart(makeMesh('plinth_rune_pad', padGeo, matRock));
    runePad.position.set(padX, padSurfY - 0.03 * S, padZ);
    animGroup.add(runePad);

    const glyphMat = makeCanvasDecal('mat_exo_botanical_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.soil;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        for (let a = 0; a <= 72; a++) {
            const t = a / 72;
            const ang = t * Math.PI * 4.2;
            const rr = rOuter * 0.78 * t;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (a === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.085, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.32, metalness: 0.12, clipCircle: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('plinth_glyph_decal', runePad, glyphMat, [rPadTop * 1.72, rPadTop * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Bulbous root crown, buttresses & fleshy calyx leaves
    const bulbGeo = makeLatheProfile([
        [0, 0], [L.rBulb * 0.85, 0], [L.rBulb * 1.05, L.bulbH * 0.30],
        [L.rBulb * 1.02, L.bulbH * 0.58], [L.rBulb * 0.82, L.bulbH * 0.86],
        [L.rBulb * 0.66, L.bulbH], [0, L.bulbH]
    ], 18, null, 42);
    const rootBulb = markNamedPart(makeMesh('plant_root_bulb', bulbGeo, matBark));
    rootBulb.position.set(0, L.bulbBaseY, 0);
    animGroup.add(rootBulb);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rBulb * 0.74, 0], [L.rBulb * 0.88, 0.06 * S],
        [L.rBulb * 0.78, 0.12 * S], [0, 0.12 * S]
    ], 18, null, 40);
    const rootCollar = makeMesh('plant_root_collar', collarGeo, matTrim);
    rootCollar.position.set(0, L.bulbTopY - 0.06 * S, 0);
    animGroup.add(rootCollar);

    // 4 gnarled root buttresses anchoring bulb into soil mound
    for (let b = 0; b < 4; b++) {
        const ang = b * (Math.PI * 0.5) + 0.42 + (rand() - 0.5) * 0.18;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [
            [c * L.rBulb * 0.62, L.bulbBaseY + L.bulbH * 0.46, s * L.rBulb * 0.62],
            [c * L.rBulb * 1.15, L.bulbBaseY + L.bulbH * 0.24, s * L.rBulb * 1.15],
            [c * L.rPlinth * 0.64, L.moundH * 0.66, s * L.rPlinth * 0.64],
            [c * L.rPlinth * 0.76, L.moundH * 0.36, s * L.rPlinth * 0.76]
        ];
        const buttress = makeMesh(`root_buttress_${b + 1}`, makeTaperedTube(pts, [0.065 * S, 0.055 * S, 0.042 * S, 0.024 * S], 10, 7), matBark);
        animGroup.add(buttress);
    }

    // 5 chunky curved calyx petals splaying outward
    for (let p = 0; p < 5; p++) {
        const ang = (p / 5) * Math.PI * 2 + 0.22;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pPts = [
            [c * L.rBulb * 0.52, L.bulbTopY - 0.08 * S, s * L.rBulb * 0.52],
            [c * L.rBulb * 1.08, L.bulbTopY + 0.06 * S, s * L.rBulb * 1.08],
            [c * L.rBulb * 1.56, L.bulbTopY + 0.02 * S, s * L.rBulb * 1.56],
            [c * L.rBulb * 1.78, L.bulbTopY - 0.10 * S, s * L.rBulb * 1.78]
        ];
        const petalGeo = makeTaperedTube(pPts, [0.068 * S, 0.095 * S, 0.072 * S, 0.018 * S], 12, 8, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0, 1, 0]
        });
        const petal = makeMesh(`calyx_petal_${p + 1}`, petalGeo, matTrim);
        animGroup.add(petal);
    }

    // 3. Coiled Primary Tentacles (3–5 driven by tentacleCount + coilTightness)
    const suckerGeo = makeLatheProfile([
        [0, 0], [L.rSucker * 0.62, 0], [L.rSucker * 1.05, L.rSucker * 0.55],
        [L.rSucker * 0.88, L.rSucker * 0.92], [L.rSucker * 0.42, L.rSucker * 0.72],
        [0, L.rSucker * 0.62]
    ], 8, null, 35);
    const tipBudGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.95 });
    const upVec = new THREE.Vector3(0, 1, 0);

    let maxTopY = L.bulbTopY + 0.4 * S;

    for (let ti = 0; ti < tentacleCount; ti++) {
        const isHero = ti === 0;
        const baseAz = isHero ? 0.35 : (0.35 + (ti / tentacleCount) * Math.PI * 2 + (ti % 2 === 0 ? 0.14 : -0.11));
        const heightMul = isHero ? 1.0 : (0.72 + ((ti * 37) % 10) * 0.024);
        const tentH = (L.crownHeight - L.bulbTopY) * heightMul;
        const spreadR = (isHero ? 0.34 : 0.42 + (ti % 2) * 0.08) * S;
        const curlTurns = (isHero ? 1.45 : 1.15) * coilTightness;
        const dirSign = ti % 2 === 0 ? 1 : -1;

        const segs = 28;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= segs; k++) {
            const u = k / segs;
            const rBaseT = L.rTentacleBase * (isHero ? 1.16 : 0.94);
            const rCur = rBaseT * Math.pow(1 - u, 0.78) + L.rTentacleTip * u;
            rads.push(rCur);

            // Lower 62% sweeps upward in an S-arch; upper 38% curls into a tight fiddlehead spiral
            const riseU = Math.min(1, u / 0.68);
            const curlU = Math.max(0, (u - 0.56) / 0.44);
            const swirlAz = baseAz + dirSign * (0.45 * u + 0.35 * Math.sin(u * Math.PI));

            const outR = (L.rBulb * 0.42) * (1 - riseU) + spreadR * Math.sin(riseU * Math.PI * 0.72)
                + (curlU > 0 ? Math.cos(curlU * Math.PI * 2 * curlTurns) * (0.16 * S * (1 - 0.52 * curlU) / Math.max(0.75, coilTightness)) : 0);
            const yCore = (L.bulbTopY - 0.12 * S) + tentH * (0.86 * Math.sin(riseU * Math.PI * 0.5) + 0.14 * riseU);
            const yCurl = curlU > 0 ? Math.sin(curlU * Math.PI * 2 * curlTurns) * (0.16 * S * (1 - 0.52 * curlU) / Math.max(0.75, coilTightness)) : 0;

            const px = Math.cos(swirlAz) * outR;
            const pz = Math.sin(swirlAz) * outR;
            const py = yCore + yCurl;
            pts.push([px, py, pz]);
            if (py > maxTopY) maxTopY = py;
        }

        const tGeo = makeTaperedTube(pts, rads, 28, 10);
        const tMesh = markNamedPart(makeMesh(`coiled_tentacle_${ti + 1}`, tGeo, matSkin));
        animGroup.add(tMesh);

        // Suction-cup nodules along the underside/flank of each coiled tentacle
        const suckerIndices = [4, 7, 10, 13, 16, 19];
        for (let si = 0; si < suckerIndices.length; si++) {
            const idx = suckerIndices[si];
            const pCur = pts[idx];
            const pNext = pts[Math.min(segs, idx + 1)];
            const pPrev = pts[Math.max(0, idx - 1)];
            const rHere = rads[idx];

            const tang = new THREE.Vector3(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
            const radOut = new THREE.Vector3(pCur[0], 0, pCur[2]);
            if (radOut.lengthSq() < 1e-5) radOut.set(Math.cos(baseAz), 0, Math.sin(baseAz));
            radOut.normalize();
            // Project radial direction perpendicular to tangent so cup sits flush on inner-lower flank
            const cupDir = radOut.clone().multiplyScalar(-1).addScaledVector(tang, tang.dot(radOut)).normalize();
            if (cupDir.lengthSq() < 1e-5) cupDir.set(0, -1, 0);

            const sScale = 0.65 + 0.55 * (rHere / L.rTentacleBase);
            const cup = makeMesh(`tentacle_sucker_${ti + 1}_${si + 1}`, suckerGeo, matTrim);
            const embedDist = Math.max(0.012 * S, rHere * 0.76);
            cup.position.set(
                pCur[0] + cupDir.x * embedDist,
                pCur[1] + cupDir.y * embedDist,
                pCur[2] + cupDir.z * embedDist
            );
            cup.quaternion.setFromUnitVectors(upVec, cupDir);
            cup.scale.setScalar(sScale);
            animGroup.add(cup);
        }

        // Bioluminescent tip bud embedded into tentacle coil tip
        const tipP = pts[segs];
        const tipPrev = pts[segs - 1];
        const tipDir = new THREE.Vector3(tipP[0] - tipPrev[0], tipP[1] - tipPrev[1], tipP[2] - tipPrev[2]).normalize();
        const bud = makeMesh(`tentacle_tip_bud_${ti + 1}`, tipBudGeo, matGlow);
        bud.position.set(
            tipP[0] - tipDir.x * 0.012 * S,
            tipP[1] - tipDir.y * 0.012 * S,
            tipP[2] - tipDir.z * 0.012 * S
        );
        bud.quaternion.setFromUnitVectors(upVec, tipDir);
        animGroup.add(bud);
    }
    suckerGeo.dispose();
    tipBudGeo.dispose();

    // 4. Back-side baby curled shoot & mineral crystal shards (back_34 & top_down silhouette richness)
    const babyPts = [];
    const babyRads = [];
    for (let k = 0; k <= 14; k++) {
        const u = k / 14;
        const curlA = u * Math.PI * 2.1 * coilTightness;
        const bx = -0.18 * S - 0.14 * S * u - Math.cos(curlA) * 0.06 * S * u;
        const by = L.bulbTopY - 0.10 * S + 0.34 * S * u + Math.sin(curlA) * 0.06 * S * u;
        const bz = -0.22 * S - 0.22 * S * u;
        babyPts.push([bx, by, bz]);
        babyRads.push(0.048 * S * (1 - 0.72 * u));
    }
    const babyCoil = makeMesh('baby_coil_back', makeTaperedTube(babyPts, babyRads, 16, 8), matSkin);
    animGroup.add(babyCoil);

    const shardSpecs = [
        [1, -0.36 * S, -0.28 * S, 0.24 * S, 0.055 * S, 0.24, -0.18],
        [2, -0.28 * S, -0.36 * S, 0.17 * S, 0.042 * S, -0.22, 0.26],
        [3, 0.44 * S, -0.06 * S, 0.20 * S, 0.048 * S, 0.16, 0.28]
    ];
    for (const [ci, cx, cz, ch, cr, tx, tz] of shardSpecs) {
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [cr * 0.85, 0], [cr, ch * 0.62], [cr * 0.42, ch * 0.88], [0, ch]
        ], 6)));
        const shard = makeMesh(`exo_crystal_shard_${ci}`, cGeo, matCrystal, false);
        const surfY = evalMoundY(Math.hypot(cx, cz));
        shard.position.set(cx, surfY - 0.03 * S, cz);
        shard.rotation.set(tx, ci * 1.1, tz);
        animGroup.add(shard);
    }

    // 5. Optional Spore Chalice, Whip Tendrils & Exo-Mushrooms (hasSporePods structure toggle)
    if (hasSporePods) {
        const stemH = L.chaliceTopY - (L.bulbTopY - 0.06 * S);
        const chaliceGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.068 * S, stemH * 0.46],
            [0.115 * S, stemH * 0.76], [L.rChaliceCup, stemH * 0.94],
            [L.rChaliceCup * 0.84, stemH], [L.rChaliceCup * 0.56, stemH * 0.82],
            [0, stemH * 0.78]
        ], 16, null, 38);
        const chalice = markNamedPart(makeMesh('spore_chalice_cup', chaliceGeo, matTrim));
        chalice.position.set(0, L.bulbTopY - 0.06 * S, 0);
        animGroup.add(chalice);

        const coreOrbGeo = makeSmoothBlob(L.rSporeOrb, { wSeg: 12, hSeg: 10, amp: 0.05 });
        const sporeCore = markNamedPart(makeMesh('spore_orb_core', coreOrbGeo, matGlow, false));
        sporeCore.position.set(0, L.chaliceTopY + L.rSporeOrb * 0.58, 0);
        animGroup.add(sporeCore);

        const membraneGeo = makeSmoothBlob(L.rSporeOrb * 1.32, { wSeg: 12, hSeg: 10, amp: 0.04 });
        const sporeMembrane = makeMesh('spore_orb_membrane', membraneGeo, matCrystal, false);
        sporeMembrane.position.copy(sporeCore.position);
        animGroup.add(sporeMembrane);

        // 3 delicate whip tendrils arcing out from the chalice with glowing buds
        const whipBudGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        for (let w = 0; w < 3; w++) {
            const wAz = w * ((Math.PI * 2) / 3) + 0.85;
            const c = Math.cos(wAz), s = Math.sin(wAz);
            const wPts = [
                [c * 0.08 * S, L.chaliceTopY - 0.06 * S, s * 0.08 * S],
                [c * 0.24 * S, L.chaliceTopY + 0.16 * S, s * 0.24 * S],
                [c * 0.36 * S, L.chaliceTopY + 0.28 * S, s * 0.36 * S],
                [c * 0.31 * S, L.chaliceTopY + 0.36 * S, s * 0.31 * S]
            ];
            const whip = makeMesh(`spore_whip_tendril_${w + 1}`, makeTaperedTube(wPts, [0.022 * S, 0.017 * S, 0.013 * S, 0.010 * S], 14, 6), matSkin);
            animGroup.add(whip);
            const wEnd = wPts[wPts.length - 1];
            const wBud = makeMesh(`spore_whip_bud_${w + 1}`, whipBudGeo, matGlow, false);
            wBud.position.set(wEnd[0], wEnd[1], wEnd[2]);
            animGroup.add(wBud);
        }
        whipBudGeo.dispose();

        // 2 miniature glowing exo-mushrooms seated on mound
        const shroomSpecs = [
            [1, -0.32 * S, 0.36 * S, 0.16 * S, 0.085 * S, 0.14],
            [2, 0.22 * S, -0.40 * S, 0.12 * S, 0.068 * S, -0.16]
        ];
        for (const [mi, mx, mz, mh, rCap, tiltZ] of shroomSpecs) {
            const stGeo = makeLatheProfile([
                [0, 0], [rCap * 0.34, 0], [rCap * 0.24, mh * 0.55], [rCap * 0.28, mh], [0, mh]
            ], 10);
            const capGeo = makeLatheProfile([
                [0, 0], [rCap * 0.92, 0], [rCap * 1.04, rCap * 0.26], [rCap * 0.72, rCap * 0.62], [0, rCap * 0.72]
            ], 12);
            const surfY = evalMoundY(Math.hypot(mx, mz));
            const stem = makeMesh(`exo_shroom_stem_${mi}`, stGeo, matBark);
            stem.position.set(mx, surfY - 0.02 * S, mz);
            stem.rotation.z = tiltZ;
            const cap = makeMesh(`exo_shroom_cap_${mi}`, capGeo, matGlow, false);
            cap.position.set(mx - Math.sin(tiltZ) * mh * 0.92, surfY - 0.02 * S + Math.cos(tiltZ) * mh * 0.92, mz);
            cap.rotation.z = tiltZ;
            animGroup.add(stem, cap);
        }
    }

    addSocket('front_entry', animGroup, [0, L.rimH, L.rPlinth + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, maxTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([plinthRim, soilMound], { name: 'col_plant_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_plant_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}