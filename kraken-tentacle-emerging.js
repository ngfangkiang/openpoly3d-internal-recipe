// Asset: kraken_tentacle_emerging | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi sea-monster emergence diorama with 5-bone skinned main tentacle,
// articulated suction cups, swirling whitewater vortex plinth, and optional shipwreck wreckage.

export const meta = {
    id: 'kraken_tentacle_emerging',
    name: 'Kraken Tentacle Emerging',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.7, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['skinned_tentacle', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['kraken', 'tentacle', 'pirate', 'ocean', 'monster', 'shipwreck', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_crimson', options: ['abyssal_crimson', 'deep_violet', 'reef_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentacleHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.2, step: 0.2 },
        curlTightness: { type: 'number', group: 'proportion', default: 0.65, min: 0.25, max: 1.0, step: 0.15 },
        hasShipwreckDebris: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Breach',
            values: { colorway: 'abyssal_crimson', accentColor: '', tentacleHeight: 3.2, curlTightness: 0.65, hasShipwreckDebris: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Kraken Coil',
            values: { colorway: 'reef_teal', accentColor: '', tentacleHeight: 2.4, curlTightness: 0.85, hasShipwreckDebris: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Leviathan Spire',
            values: { colorway: 'deep_violet', accentColor: '', tentacleHeight: 4.2, curlTightness: 0.55, hasShipwreckDebris: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Tide',
            values: { colorway: 'deep_violet', accentColor: '#00E5FF', tentacleHeight: 3.4, curlTightness: 0.70, hasShipwreckDebris: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Sea Whip',
            values: { colorway: 'abyssal_crimson', accentColor: '#FF9E2C', tentacleHeight: 3.8, curlTightness: 0.25, hasShipwreckDebris: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['pirate_shipwreck_hull', 'abyssal_sea_lantern', 'barnacle_treasure_chest', 'sea_serpent_fin_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeSkinnedTube, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_crimson', 'deep_violet', 'reef_teal'], 'abyssal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentacleHeight = clamp(options.tentacleHeight, 2.4, 4.2, 3.2);
    const curlTightness = clamp(options.curlTightness, 0.25, 1.0, 0.65);
    const hasShipwreckDebris = options.hasShipwreckDebris !== undefined ? Boolean(options.hasShipwreckDebris) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tentacleHeight, curlTightness, hasShipwreckDebris, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_crimson: { skin: '#9E2B3E', sucker: '#F2C4B0', water: '#174E6B', abyss: '#0A2538', glow: '#00E5FF' },
        deep_violet: { skin: '#5C337A', sucker: '#E5B8D0', water: '#153B63', abyss: '#091A30', glow: '#38F2FF' },
        reef_teal: { skin: '#217572', sucker: '#F0D5B2', water: '#1A627A', abyss: '#0C2F3E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.48 * S,
        baseH: 0.34 * S,
        rWell: 0.68 * S,
        tentacleH: tentacleHeight * S,
        rTentacleBase: 0.42 * S,
        rTentacleTip: 0.055 * S,
        curlTightness,
        hasShipwreckDebris,
        rBarrel: 0.28 * S,
        barrelH: 0.68 * S,
        rAuxBase: 0.17 * S,
        rAuxTip: 0.032 * S
    });

    const matSkin = makeMat('mat_kraken_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.04,
        microKind: 'hide_wrinkle', clearcoat: 0.28, clearcoatRoughness: 0.34,
        aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matSucker = makeMat('mat_kraken_sucker', 'secondary_trim', {
        color: pal.sucker, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matBarnacle = makeMat('mat_kraken_barnacle', 'stone_mineral', {
        color: '#D6CFC0', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matWater = makeMat('mat_ocean_water', 'primary_surface', {
        color: pal.water, roughness: 0.14, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'cool'
    });
    const matAbyss = makeMat('mat_ocean_abyss', 'primary_surface', {
        color: pal.abyss, roughness: 0.18, metalness: 0.06, aoMode: 'cool'
    });
    const matFoam = makeMat('mat_ocean_foam', 'secondary_trim', {
        color: '#ECF7FC', roughness: 0.76, metalness: 0.02, aoMode: 'cool'
    });
    const matWood = makeMat('mat_wreck_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_wreck_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBio = makeMat('mat_kraken_biolum', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const emblemMat = makeCanvasDecal('mat_wreck_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
            bgColor: '#5A381D', primaryColor: '#D4A24C', accentColor: '#E8DFC8'
        });
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kraken_skin) matByName.mat_kraken_skin.color.set(p.skin);
        if (matByName.mat_kraken_sucker) matByName.mat_kraken_sucker.color.set(p.sucker);
        if (matByName.mat_ocean_water) matByName.mat_ocean_water.color.set(p.water);
        if (matByName.mat_ocean_abyss) matByName.mat_ocean_abyss.color.set(p.abyss);
        if (matByName.mat_kraken_biolum) {
            matByName.mat_kraken_biolum.color.set(g);
            setDayEmissive(matByName.mat_kraken_biolum, g, 0.24);
            setNightEmissive(matByName.mat_kraken_biolum, g, 1.55);
        }
    });

    // ---- 1. Swirling Ocean Base Plinth & Abyssal Crater ----
    const waterPlinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.baseH * 0.28],
        [L.rPlinth * 0.96, L.baseH * 0.68],
        [L.rPlinth * 0.80, L.baseH * 0.94],
        [L.rWell * 1.12, L.baseH * 1.02],
        [L.rWell * 0.92, L.baseH * 0.62],
        [0, L.baseH * 0.56]
    ], 24);
    const waterBase = markNamedPart(makeMesh('kraken_water_base', waterPlinthGeo, matWater));
    animGroup.add(waterBase);

    const abyssWellGeo = makeLatheProfile([
        [0, L.baseH * 0.36],
        [L.rWell * 0.94, L.baseH * 0.36],
        [L.rWell * 0.88, L.baseH * 0.66],
        [0, L.baseH * 0.64]
    ], 18);
    const abyssWell = markNamedPart(makeMesh('kraken_abyss_well', abyssWellGeo, matAbyss));
    animGroup.add(abyssWell);

    // Swirling whitewater crests around emergence crater
    for (let i = 0; i < 6; i++) {
        const a0 = (i / 6) * Math.PI * 2 + 0.22;
        const rInner = L.rWell * (0.96 + (i % 2) * 0.14);
        const rOuter = L.rPlinth * (0.86 + (i % 2) * 0.08);
        const crestH = L.baseH * (1.28 + (i % 3) * 0.24);
        const pts = [
            [Math.cos(a0 - 0.18) * rOuter, L.baseH * 0.52, Math.sin(a0 - 0.18) * rOuter],
            [Math.cos(a0 + 0.12) * (rInner + rOuter) * 0.52, L.baseH * 0.96, Math.sin(a0 + 0.12) * (rInner + rOuter) * 0.52],
            [Math.cos(a0 + 0.42) * rInner * 1.06, crestH, Math.sin(a0 + 0.42) * rInner * 1.06],
            [Math.cos(a0 + 0.64) * rInner * 1.24, crestH * 0.84, Math.sin(a0 + 0.64) * rInner * 1.24]
        ];
        const crestGeo = makeTaperedTube(pts, [0.06 * S, 0.14 * S, 0.12 * S, 0.035 * S], 10, 8, { profile: 'round' });
        const crestMesh = makeMesh(`splash_crest_${i + 1}`, crestGeo, i % 2 === 0 ? matFoam : matWater);
        animGroup.add(crestMesh);
    }

    const foamPuffGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.35;
        const dist = L.rWell * 0.92 + (i % 2) * 0.24 * S;
        const puff = makeMesh(`foam_puff_${i + 1}`, foamPuffGeo, matFoam);
        puff.position.set(Math.cos(ang) * dist, L.baseH * (0.82 + (i % 2) * 0.12), Math.sin(ang) * dist);
        puff.rotation.set((rand() - 0.5) * 0.16, ang + 0.5, (rand() - 0.5) * 0.16);
        const ps = 0.82 + (i % 3) * 0.20;
        puff.scale.set(ps, ps * 0.85, ps);
        animGroup.add(puff);
    }
    foamPuffGeo.dispose();

    // ---- 2. Main Skinned Kraken Tentacle (5-Bone Articulated Chain) ----
    const tentaclePivot = mountPivotAtLocal('tentacle_pivot', animGroup, [0, L.baseH * 0.46, 0], {
        role: 'tentacle_root',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-24, 24] }
    });

    function evalMainTentacle(u) {
        const h = L.tentacleH;
        const c = L.curlTightness;
        const archZ = Math.sin(u * Math.PI * 1.18) * (0.48 + 0.22 * c) * S;
        const swayX = Math.sin(u * Math.PI * 1.45 - 0.25) * 0.26 * S;
        let y = -0.08 * S + u * h * (1.0 - 0.14 * c * Math.pow(u, 2.2));
        let z = archZ;
        let x = swayX;

        if (u > 0.58) {
            const tu = (u - 0.58) / 0.42;
            const curlAng = tu * Math.PI * (0.75 + 1.15 * c);
            const curlR = (0.36 - 0.12 * c) * S * (1 - 0.45 * tu);
            z += Math.sin(curlAng) * curlR;
            y -= (1 - Math.cos(curlAng)) * curlR * (0.78 + 0.35 * c);
            x -= Math.sin(tu * Math.PI) * 0.14 * S;
        }
        const radius = L.rTentacleBase * Math.pow(1 - u, 0.78) + L.rTentacleTip * u;
        return { pos: [x, y, z], radius };
    }

    const sampleCount = 14;
    const tentaclePts = [];
    const tentacleRadii = [];
    for (let i = 0; i < sampleCount; i++) {
        const u = i / (sampleCount - 1);
        const s = evalMainTentacle(u);
        tentaclePts.push(s.pos);
        tentacleRadii.push(s.radius);
    }

    const tentacleRig = makeSkinnedTube('kraken_main_tentacle', tentaclePts, tentacleRadii, matSkin, {
        boneCount: 5,
        bonePrefix: 'tentacle',
        parent: tentaclePivot,
        pinRoot: true,
        tubularSeg: 28,
        radialSeg: 14,
        profile: 'round',
        normalHint: [0, 0, 1]
    });
    markNamedPart(tentacleRig.mesh);

    // Compute exact bone origins in tentaclePivot space for rigid detail parenting
    const boneOrigins = [];
    let bxAcc = 0, byAcc = 0, bzAcc = 0;
    for (let i = 0; i < tentacleRig.bones.length; i++) {
        const bp = tentacleRig.bones[i].position;
        bxAcc += bp.x;
        byAcc += bp.y;
        bzAcc += bp.z;
        boneOrigins.push([bxAcc, byAcc, bzAcc]);
    }

    function findNearestBone(pt) {
        let bestIdx = 0;
        let bestD2 = Infinity;
        for (let i = 0; i < boneOrigins.length; i++) {
            const bo = boneOrigins[i];
            const dx = pt[0] - bo[0], dy = pt[1] - bo[1], dz = pt[2] - bo[2];
            const d2 = dx * dx + dy * dy + dz * dz;
            if (d2 < bestD2) {
                bestD2 = d2;
                bestIdx = i;
            }
        }
        return bestIdx;
    }

    function evalTentacleFrame(u) {
        const eps = 0.015;
        const p0 = evalMainTentacle(Math.max(0, u - eps)).pos;
        const p1 = evalMainTentacle(Math.min(1, u + eps)).pos;
        const cur = evalMainTentacle(u);
        const tVec = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        const refFwd = new THREE.Vector3(0, 0, 1);
        const sideVec = new THREE.Vector3().crossVectors(tVec, refFwd);
        if (sideVec.lengthSq() < 1e-4) sideVec.set(1, 0, 0);
        sideVec.normalize();
        const ventralVec = new THREE.Vector3().crossVectors(sideVec, tVec).normalize();
        if (ventralVec.z < 0 && u < 0.72) ventralVec.negate();
        return { pos: cur.pos, radius: cur.radius, tangent: tVec, side: sideVec, ventral: ventralVec };
    }

    // ---- 3. Articulated Double-Row Suction Cups (Parented to Tentacle Bones) ----
    const suckerBaseGeo = makeLatheProfile([
        [0, 0],
        [0.62, 0.02],
        [0.86, 0.24],
        [1.0, 0.56],
        [0.88, 0.72],
        [0.54, 0.68],
        [0.34, 0.36],
        [0, 0.32]
    ], 10);
    const upAxisVec = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < 12; i++) {
        const u = 0.14 + (i / 11) * 0.74;
        const sideSign = i % 2 === 0 ? 1 : -1;
        const f = evalTentacleFrame(u);
        const rCup = f.radius * 0.42;
        const outDir = f.ventral.clone().multiplyScalar(0.84).addScaledVector(f.side, sideSign * 0.52).normalize();
        const embedDist = f.radius * 0.84;
        const worldPt = [
            f.pos[0] + outDir.x * embedDist,
            f.pos[1] + outDir.y * embedDist,
            f.pos[2] + outDir.z * embedDist
        ];
        const bIdx = findNearestBone(worldPt);
        const bo = boneOrigins[bIdx];
        const cup = makeMesh(`sucker_cup_${i + 1}`, suckerBaseGeo, matSucker);
        cup.position.set(worldPt[0] - bo[0], worldPt[1] - bo[1], worldPt[2] - bo[2]);
        cup.quaternion.setFromUnitVectors(upAxisVec, outDir);
        cup.scale.set(rCup, rCup * 0.92, rCup);
        tentacleRig.bones[bIdx].add(cup);
    }
    suckerBaseGeo.dispose();

    // ---- 4. Back-3/4 Dorsal Dermal Ridges & Bioluminescent Flank Nodes ----
    const ridgeGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.72, scaleY: 1.25, scaleZ: 0.68 });
    for (let i = 0; i < 7; i++) {
        const u = 0.12 + (i / 6) * 0.70;
        const f = evalTentacleFrame(u);
        const dorsalDir = f.ventral.clone().negate();
        const rNode = f.radius * 0.34;
        const worldPt = [
            f.pos[0] + dorsalDir.x * f.radius * 0.80,
            f.pos[1] + dorsalDir.y * f.radius * 0.80,
            f.pos[2] + dorsalDir.z * f.radius * 0.80
        ];
        const bIdx = findNearestBone(worldPt);
        const bo = boneOrigins[bIdx];
        const ridge = makeMesh(`dermal_ridge_${i + 1}`, ridgeGeo, matSkin);
        ridge.position.set(worldPt[0] - bo[0], worldPt[1] - bo[1], worldPt[2] - bo[2]);
        ridge.quaternion.setFromUnitVectors(upAxisVec, dorsalDir);
        ridge.scale.set(rNode, rNode * 0.85, rNode * 1.15);
        tentacleRig.bones[bIdx].add(ridge);
    }
    ridgeGeo.dispose();

    const bioNodeGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });
    for (let i = 0; i < 6; i++) {
        const u = 0.18 + (i / 5) * 0.66;
        const sgn = i % 2 === 0 ? 1 : -1;
        const f = evalTentacleFrame(u);
        const flankDir = f.side.clone().multiplyScalar(sgn * 0.92).addScaledVector(f.ventral, -0.32).normalize();
        const rBio = f.radius * 0.24;
        const worldPt = [
            f.pos[0] + flankDir.x * f.radius * 0.88,
            f.pos[1] + flankDir.y * f.radius * 0.88,
            f.pos[2] + flankDir.z * f.radius * 0.88
        ];
        const bIdx = findNearestBone(worldPt);
        const bo = boneOrigins[bIdx];
        const orb = makeMesh(`bio_node_${i + 1}`, bioNodeGeo, matBio, false);
        orb.position.set(worldPt[0] - bo[0], worldPt[1] - bo[1], worldPt[2] - bo[2]);
        orb.quaternion.setFromUnitVectors(upAxisVec, flankDir);
        orb.scale.set(rBio, rBio, rBio);
        tentacleRig.bones[bIdx].add(orb);
    }
    bioNodeGeo.dispose();

    // Encrusted sea barnacles near emergence collar
    const barnacleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.95, 0],
        [0.72, 0.55],
        [0.44, 0.95],
        [0.24, 0.72],
        [0, 0.68]
    ], 7)));
    for (let i = 0; i < 4; i++) {
        const u = 0.08 + i * 0.055;
        const ang = -0.9 + i * 1.45;
        const f = evalTentacleFrame(u);
        const bDir = f.side.clone().multiplyScalar(Math.cos(ang)).addScaledVector(f.ventral, Math.sin(ang)).normalize();
        const rBarn = 0.085 * S * (1 - i * 0.08);
        const worldPt = [
            f.pos[0] + bDir.x * f.radius * 0.84,
            f.pos[1] + bDir.y * f.radius * 0.84,
            f.pos[2] + bDir.z * f.radius * 0.84
        ];
        const bIdx = findNearestBone(worldPt);
        const bo = boneOrigins[bIdx];
        const barn = makeMesh(`kraken_barnacle_${i + 1}`, barnacleGeo, matBarnacle);
        barn.position.set(worldPt[0] - bo[0], worldPt[1] - bo[1], worldPt[2] - bo[2]);
        barn.quaternion.setFromUnitVectors(upAxisVec, bDir);
        barn.scale.set(rBarn, rBarn * 0.95, rBarn);
        tentacleRig.bones[bIdx].add(barn);
    }

    // ---- 5. Optional Shipwreck Debris, Rum Barrel & Auxiliary Reaching Tendril ----
    if (L.hasShipwreckDebris) {
        // Shattered pirate hull planks wedged into left-front swirling foam
        const heroPlank = markNamedPart(makeMesh(
            'wreck_hull_plank_hero',
            bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 1.18 * S, 0.11 * S, 0.025 * S, 2, 2.45)),
            matWood
        ));
        heroPlank.position.set(0.84 * S, L.baseH * 0.55 + 0.42 * S, 0.42 * S);
        heroPlank.rotation.set(-0.24, 0.42, -0.34);
        animGroup.add(heroPlank);

        mountSurfaceDecal('wreck_emblem_decal', heroPlank, emblemMat, [0.42 * S, 0.42 * S], {
            face: '+z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });

        const plankStrap = makeMesh('wreck_plank_iron_band', makeRoundedBox(0.58 * S, 0.09 * S, 0.13 * S, 0.014 * S, 1, 2.5), matIron);
        plankStrap.position.set(0, -0.28 * S, 0);
        heroPlank.add(plankStrap);

        const plank2 = makeMesh(
            'wreck_hull_plank_2',
            makeRoundedBox(0.32 * S, 0.88 * S, 0.09 * S, 0.02 * S, 2, 2.45),
            matWood
        );
        plank2.position.set(0.56 * S, L.baseH * 0.52 + 0.30 * S, 0.72 * S);
        plank2.rotation.set(0.18, -0.35, -0.48);
        animGroup.add(plank2);

        const plank3 = makeMesh(
            'wreck_hull_plank_3',
            makeRoundedBox(0.28 * S, 0.74 * S, 0.08 * S, 0.02 * S, 2, 2.45),
            matWood
        );
        plank3.position.set(-0.78 * S, L.baseH * 0.50 + 0.22 * S, -0.64 * S);
        plank3.rotation.set(0.32, 0.65, 0.44);
        animGroup.add(plank3);

        // Tilted pirate rum barrel nestled in rear-right foam (elevated inside water base -> zero floor lift)
        const barrelGeo = makeLatheProfile([
            [0, -L.barrelH * 0.5],
            [L.rBarrel * 0.82, -L.barrelH * 0.5],
            [L.rBarrel, -L.barrelH * 0.16],
            [L.rBarrel, L.barrelH * 0.16],
            [L.rBarrel * 0.82, L.barrelH * 0.5],
            [0, L.barrelH * 0.5]
        ], 14);
        const barrelMesh = markNamedPart(makeMesh('wreck_rum_barrel', barrelGeo, matWood));
        barrelMesh.position.set(-0.82 * S, L.baseH * 0.72 + L.rBarrel * 0.62, 0.22 * S);
        barrelMesh.rotation.set(0.54, 0.38, 0.48);
        animGroup.add(barrelMesh);

        const hoopGeo = makeLatheProfile([
            [L.rBarrel * 0.90, -0.032 * S],
            [L.rBarrel * 0.99, -0.032 * S],
            [L.rBarrel * 0.99, 0.032 * S],
            [L.rBarrel * 0.90, 0.032 * S]
        ], 14);
        for (const [hi, hy] of [[1, -L.barrelH * 0.26], [2, L.barrelH * 0.26]]) {
            const hoop = makeMesh(`wreck_barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(0, hy, 0);
            barrelMesh.add(hoop);
        }
        hoopGeo.dispose();

        // Auxiliary smaller reaching tentacle emerging on the -X / +Z flank for asymmetric hero balance
        const auxPts = [
            [-0.52 * S, L.baseH * 0.35, 0.48 * S],
            [-0.68 * S, L.baseH * 0.95 + 0.28 * S, 0.62 * S],
            [-0.96 * S, L.baseH * 1.05 + 0.66 * S, 0.42 * S],
            [-0.84 * S, L.baseH * 1.05 + 0.92 * S, 0.12 * S],
            [-0.58 * S, L.baseH * 1.05 + 0.78 * S, 0.04 * S]
        ];
        const auxRadii = [L.rAuxBase, L.rAuxBase * 0.82, L.rAuxBase * 0.60, L.rAuxBase * 0.38, L.rAuxTip];
        const auxGeo = makeTaperedTube(auxPts, auxRadii, 16, 10, { profile: 'round' });
        const auxTentacle = markNamedPart(makeMesh('kraken_aux_tentacle', auxGeo, matSkin));
        animGroup.add(auxTentacle);

        const auxCupGeo = makeLatheProfile([
            [0, 0], [0.75, 0.05], [1.0, 0.55], [0.65, 0.72], [0.30, 0.35], [0, 0.30]
        ], 8);
        for (let ci = 1; ci <= 3; ci++) {
            const p = auxPts[ci];
            const rC = auxRadii[ci] * 0.46;
            const cup = makeMesh(`aux_sucker_${ci}`, auxCupGeo, matSucker);
            cup.position.set(p[0] + auxRadii[ci] * 0.65, p[1] - auxRadii[ci] * 0.25, p[2] + auxRadii[ci] * 0.40);
            cup.rotation.set(0.45, 0.4, -0.95);
            cup.scale.set(rC, rC, rC);
            animGroup.add(cup);
        }
        auxCupGeo.dispose();

        // Two extra barnacles on the hero hull plank
        for (const [bi, bx, by] of [[1, -0.16 * S, -0.36 * S], [2, 0.14 * S, -0.44 * S]]) {
            const b = makeMesh(`plank_barnacle_${bi}`, barnacleGeo, matBarnacle);
            b.position.set(bx, by, 0.05 * S);
            b.rotation.x = Math.PI * 0.5;
            b.scale.set(0.065 * S, 0.055 * S, 0.065 * S);
            heroPlank.add(b);
        }
    }
    barnacleGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'prop_small']
    });
    const gripBone = tentacleRig.bones[Math.min(3, tentacleRig.bones.length - 1)];
    addSocket('tentacle_grip', gripBone, [0, 0.05 * S, 0.22 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'character_rider']
    });
    addSocket('roof_mount', tentacleRig.tipBone, tentacleRig.tipLocalPos, [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider(waterBase, { name: 'col_kraken_water_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_kraken_tentacle_lower',
        type: 'capsule',
        parentNode: tentacleRig.bones[1],
        center: [0, 0.22 * S, 0.08 * S],
        radius: L.rTentacleBase * 0.85,
        height: L.tentacleH * 0.44,
        axis: 'y',
        layer: 'creature'
    });
    addCollider({
        name: 'col_kraken_tentacle_upper',
        type: 'capsule',
        parentNode: gripBone,
        center: [0, 0.16 * S, 0.12 * S],
        radius: L.rTentacleBase * 0.48,
        height: L.tentacleH * 0.34,
        axis: 'y',
        layer: 'creature'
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