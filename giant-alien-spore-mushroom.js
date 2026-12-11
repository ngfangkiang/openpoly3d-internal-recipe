// Asset: giant_alien_spore_mushroom | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Hero bioluminescent alien spore mushroom diorama with curved stalk, ribbed gills, shelf fungi & spore pods.

export const meta = {
    id: 'giant_alien_spore_mushroom',
    name: 'Giant Alien Spore Mushroom',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'mushroom', 'fungus', 'spore', 'bioluminescent', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_violet', options: ['nebula_violet', 'biolum_cyan', 'crimson_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.2, step: 0.2 },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSporeCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nebula Violet Giant',
            values: { colorway: 'nebula_violet', accentColor: '', stalkHeight: 4.8, capSpread: 1.0, hasSporeCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Spore Sprout',
            values: { colorway: 'biolum_cyan', accentColor: '', stalkHeight: 3.6, capSpread: 0.8, hasSporeCluster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Elder Cap',
            values: { colorway: 'crimson_spore', accentColor: '', stalkHeight: 6.2, capSpread: 1.25, hasSporeCluster: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Bloom',
            values: { colorway: 'nebula_violet', accentColor: '#00E5FF', stalkHeight: 5.0, capSpread: 1.05, hasSporeCluster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Slender Spire Fungus',
            values: { colorway: 'biolum_cyan', accentColor: '#FF3B6B', stalkHeight: 5.4, capSpread: 0.9, hasSporeCluster: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bioluminescent_crystal_cluster', 'alien_spore_pod_nest', 'exoplanet_moss_arch', 'alien_hover_probe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeRoundedBox, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_violet', 'biolum_cyan', 'crimson_spore'], 'nebula_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 3.6, 6.2, 4.8);
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const hasSporeCluster = options.hasSporeCluster !== undefined ? Boolean(options.hasSporeCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stalkHeight, capSpread, hasSporeCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nebula_violet: {
            cap: '#5B348B', stalk: '#E6D9EC', gills: '#9F7CC6',
            moss: '#2D6B68', basalt: '#434857', glow: '#00E5FF'
        },
        biolum_cyan: {
            cap: '#1B6E8C', stalk: '#DCEFE8', gills: '#62B8C6',
            moss: '#2B6E52', basalt: '#3C4652', glow: '#64FFDA'
        },
        crimson_spore: {
            cap: '#9E2B4B', stalk: '#EFE0D5', gills: '#D47B86',
            moss: '#4A5D3B', basalt: '#4B444C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nebula_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkH: stalkHeight * S,
        rPlinth: 1.78 * S,
        plinthH: 0.34 * S,
        rStalkBase: 0.56 * S,
        rStalkMid: 0.31 * S,
        rStalkTop: 0.40 * S,
        rCap: 1.62 * capSpread * S,
        capH: 1.16 * capSpread * S,
        capTiltX: 0.08,
        capTiltZ: -0.07,
        stalkCurveX: 0.24 * S,
        stalkCurveZ: 0.16 * S,
        hasSporeCluster
    });

    const matBasalt = makeMat('mat_alien_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02,
        microKind: 'cloth', aoMode: 'cool'
    });
    const matStalk = makeMat('mat_mushroom_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.58, metalness: 0.02,
        microKind: 'hide_wrinkle', aoBottom: 0.62, aoTop: 1.0
    });
    const matCap = makeMat('mat_mushroom_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.36, metalness: 0.06,
        microKind: 'scales', surfaceFinish: 'satin', aoBottom: 0.58, aoTop: 1.04
    });
    const matGills = makeMat('mat_mushroom_gills', 'secondary_trim', {
        color: pal.gills, roughness: 0.62, metalness: 0.02,
        aoBottom: 0.55, aoTop: 0.96
    });
    const matSporeGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.55, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.basalt);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_mushroom_stalk) matByName.mat_mushroom_stalk.color.set(p.stalk);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.cap);
        if (matByName.mat_mushroom_gills) matByName.mat_mushroom_gills.color.set(p.gills);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.35);
            setNightEmissive(matByName.mat_spore_glow, g, 1.65);
        }
    });

    // ---- 1. Grounded Alien Basalt Plinth & Moss Cushion ----
    const plinthPairs = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.34],
        [L.rPlinth * 0.92, L.plinthH * 0.82],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh(
        'alien_basalt_plinth',
        makeLatheProfile(plinthPairs, lodSeg(20, 12)),
        matBasalt
    ));
    animGroup.add(plinthMesh);

    const mossPairs = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.76, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.80, L.plinthH + 0.05 * S],
        [L.rPlinth * 0.64, L.plinthH + 0.13 * S],
        [0, L.plinthH + 0.15 * S]
    ];
    const mossMound = markNamedPart(makeMesh(
        'alien_moss_mound',
        makeLatheProfile(mossPairs, lodSeg(18, 12)),
        matMoss
    ));
    animGroup.add(mossMound);

    const rockSpecs = [
        { x: -1.16 * S, z: 0.74 * S, r: 0.32 * S, sx: 1.25, sy: 0.72, sz: 0.95, ry: 0.4, seed: 11 },
        { x: 1.12 * S, z: -0.82 * S, r: 0.36 * S, sx: 1.15, sy: 0.82, sz: 1.10, ry: 1.9, seed: 23 },
        { x: -0.88 * S, z: -1.04 * S, r: 0.26 * S, sx: 1.10, sy: 0.68, sz: 1.20, ry: 2.7, seed: 37 },
        { x: 0.96 * S, z: 0.98 * S, r: 0.24 * S, sx: 1.20, sy: 0.64, sz: 0.90, ry: 0.9, seed: 51 }
    ];
    for (const [idx, rk] of rockSpecs.entries()) {
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14,
            scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed
        })));
        const rockMesh = makeMesh(`alien_rock_${idx + 1}`, rockGeo, matBasalt);
        rockMesh.position.set(rk.x, L.plinthH + rk.r * rk.sy * 0.42, rk.z);
        rockMesh.rotation.y = rk.ry;
        animGroup.add(rockMesh);
    }

    // ---- 2. Curved Hero Stalk, Root Buttresses & Annulus Collar ----
    const stalkBaseY = L.plinthH + 0.04 * S;
    const stalkTopY = stalkBaseY + L.stalkH;
    const evalStalkCenter = (t) => {
        const y = stalkBaseY + t * L.stalkH;
        const x = Math.sin(t * Math.PI * 1.12) * L.stalkCurveX;
        const z = Math.sin(t * Math.PI * 0.95) * L.stalkCurveZ;
        return [x, y, z];
    };
    const evalStalkRadius = (t) => {
        if (t < 0.25) {
            const u = t / 0.25;
            return L.rStalkBase * (1 - u) + L.rStalkMid * u;
        }
        if (t < 0.78) {
            const u = (t - 0.25) / 0.53;
            return L.rStalkMid * (1 - 0.08 * Math.sin(u * Math.PI));
        }
        const u = (t - 0.78) / 0.22;
        return L.rStalkMid * (1 - u) + L.rStalkTop * u;
    };

    const stalkPts = [];
    const stalkRadii = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        stalkPts.push(evalStalkCenter(t));
        stalkRadii.push(evalStalkRadius(t));
    }
    const heroStalk = markNamedPart(makeMesh(
        'hero_mushroom_stalk',
        makeTaperedTube(stalkPts, stalkRadii, lodSeg(18, 12), lodSeg(14, 10)),
        matStalk
    ));
    animGroup.add(heroStalk);

    // 6 Flared Mycelium Root Buttresses anchoring stalk to plinth
    for (let rIdx = 0; rIdx < 6; rIdx++) {
        const ang = (rIdx / 6) * Math.PI * 2 + 0.22;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rLen = (0.74 + (rIdx % 2) * 0.14) * S;
        const rootPts = [
            [ca * L.rStalkMid * 0.62, stalkBaseY + 0.62 * S, sa * L.rStalkMid * 0.62],
            [ca * (L.rStalkBase * 0.88), stalkBaseY + 0.28 * S, sa * (L.rStalkBase * 0.88)],
            [ca * (L.rStalkBase + rLen * 0.48), stalkBaseY + 0.08 * S, sa * (L.rStalkBase + rLen * 0.48)],
            [ca * (L.rStalkBase + rLen * 0.85), L.plinthH - 0.04 * S, sa * (L.rStalkBase + rLen * 0.85)]
        ];
        const rootMesh = makeMesh(
            `mycelium_root_${rIdx + 1}`,
            makeTaperedTube(rootPts, [0.16 * S, 0.13 * S, 0.08 * S, 0.04 * S], lodSeg(8, 6), lodSeg(8, 6)),
            matStalk
        );
        animGroup.add(rootMesh);
    }

    // Sculpted Annulus Collar Ring on upper stalk
    const collarT = 0.74;
    const collarCenter = evalStalkCenter(collarT);
    const rCollarCore = evalStalkRadius(collarT);
    const collarPairs = [
        [0, -0.06 * S],
        [rCollarCore * 0.92, -0.06 * S],
        [rCollarCore * 1.56, -0.14 * S],
        [rCollarCore * 1.62, -0.04 * S],
        [rCollarCore * 1.32, 0.08 * S],
        [rCollarCore * 0.92, 0.12 * S],
        [0, 0.12 * S]
    ];
    const annulusCollar = markNamedPart(makeMesh(
        'stalk_annulus_collar',
        makeLatheProfile(collarPairs, lodSeg(18, 12)),
        matGills
    ));
    annulusCollar.position.set(collarCenter[0], collarCenter[1], collarCenter[2]);
    annulusCollar.rotation.set(0.06, 0, -0.05);
    animGroup.add(annulusCollar);

    // Asymmetric Bioluminescent Spiral Vein hugging the curved stalk
    const veinPts = [];
    const veinRadii = [];
    const veinSamples = 20;
    for (let i = 0; i <= veinSamples; i++) {
        const u = i / veinSamples;
        const t = 0.08 + u * 0.68;
        const c = evalStalkCenter(t);
        const rSurf = evalStalkRadius(t) + 0.014 * S;
        const theta = u * Math.PI * 3.2 + 0.6;
        veinPts.push([c[0] + Math.cos(theta) * rSurf, c[1], c[2] + Math.sin(theta) * rSurf]);
        veinRadii.push((0.022 + 0.012 * Math.sin(u * Math.PI)) * S);
    }
    const spiralVein = markNamedPart(makeMesh(
        'biolum_spiral_vein',
        makeTaperedTube(veinPts, veinRadii, lodSeg(22, 14), lodSeg(6, 5)),
        matSporeGlow,
        false
    ));
    animGroup.add(spiralVein);

    // ---- 3. Giant Alien Dome Cap, Under-Cap Gills & Bioluminescent Pustules ----
    const capAnchor = evalStalkCenter(1.0);
    const capGroup = new THREE.Group();
    capGroup.name = 'hero_cap_assembly';
    capGroup.position.set(capAnchor[0], capAnchor[1] - 0.12 * S, capAnchor[2]);
    capGroup.rotation.set(L.capTiltX, 0.18, L.capTiltZ);
    animGroup.add(capGroup);

    const capProfile = [
        [0, L.capH * 0.14],
        [L.rCap * 0.34, L.capH * 0.16],
        [L.rCap * 0.76, L.capH * 0.08],
        [L.rCap * 0.96, -0.02 * S],
        [L.rCap * 1.02, 0.07 * S],
        [L.rCap * 0.95, L.capH * 0.34],
        [L.rCap * 0.72, L.capH * 0.70],
        [L.rCap * 0.38, L.capH * 0.94],
        [0, L.capH]
    ];
    const heroCap = markNamedPart(makeMesh(
        'hero_alien_cap',
        makeLatheProfile(capProfile, lodSeg(24, 16)),
        matCap
    ));
    capGroup.add(heroCap);

    // Under-cap Radial Ribbed Gills
    const gillCount = 18;
    const gillLen = L.rCap * 0.62;
    const gillGeo = makeRoundedBox(0.036 * S, 0.14 * S, gillLen, 0.012 * S, 1, 2.4);
    for (let g = 0; g < gillCount; g++) {
        const ang = (g / gillCount) * Math.PI * 2;
        const rMidGill = L.rStalkTop * 0.85 + gillLen * 0.44;
        const gill = makeMesh(`cap_gill_${g + 1}`, gillGeo, matGills, false);
        gill.position.set(Math.sin(ang) * rMidGill, L.capH * 0.10, Math.cos(ang) * rMidGill);
        gill.rotation.y = ang;
        capGroup.add(gill);
    }
    gillGeo.dispose();

    // Eval upper dome surface Y for flush bioluminescent pustules
    const evalCapDomeY = (fracR) => {
        const u = clamp(fracR, 0, 1, 0.5);
        return L.capH * (1 - 0.88 * Math.pow(u, 1.75));
    };

    const pustuleCoords = [
        [0.24, 0.3, 0.16], [0.32, 2.3, 0.14], [0.28, 4.4, 0.15],
        [0.54, 0.8, 0.18], [0.58, 1.9, 0.13], [0.52, 3.1, 0.17],
        [0.60, 4.1, 0.14], [0.56, 5.4, 0.16],
        [0.78, 0.1, 0.12], [0.80, 1.4, 0.13], [0.76, 2.7, 0.12],
        [0.82, 4.8, 0.13]
    ];
    for (const [pi, [fracR, ang, rScale]] of pustuleCoords.entries()) {
        const rSpot = rScale * capSpread * S;
        const px = Math.cos(ang) * L.rCap * fracR;
        const pz = Math.sin(ang) * L.rCap * fracR;
        const py = evalCapDomeY(fracR);
        const spotGeo = makeSmoothBlob(rSpot, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08,
            scaleX: 1.05, scaleY: 0.48, scaleZ: 1.05, seed: 70 + pi * 5
        });
        const spot = makeMesh(`cap_biolum_spot_${pi + 1}`, spotGeo, matSporeGlow, false);
        spot.position.set(px, py - rSpot * 0.10, pz);
        const slopeTilt = fracR * 0.68;
        spot.rotation.set(Math.sin(ang) * slopeTilt, 0, -Math.cos(ang) * slopeTilt);
        capGroup.add(spot);
    }

    // 512px Bioluminescent Crown Spore-Ring Decal
    const crownDecalMat = makeCanvasDecal('mat_cap_spore_ring_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.29, cy + Math.sin(a) * w * 0.29, w * 0.032, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true,
        roughness: 0.18, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });
    const crownDecalSize = L.rCap * 0.58;
    mountSurfaceDecal('cap_crown_spore_ring', heroCap, crownDecalMat, [crownDecalSize, crownDecalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S,
        conformToSurface: 'auto', parent: capGroup
    });

    // ---- 4. Optional Spore Cluster (Shelf Fungi, Satellite Mushrooms, Hanging Spore Pods & Floating Motes) ----
    if (L.hasSporeCluster) {
        // 4A. Asymmetric Bracket Shelf Caps along the main stalk
        const shelfSpecs = [
            { t: 0.38, ang: 0.45, rShelf: 0.52 * S, hShelf: 0.22 * S },
            { t: 0.58, ang: -2.25, rShelf: 0.44 * S, hShelf: 0.19 * S }
        ];
        for (const [si, sh] of shelfSpecs.entries()) {
            const c = evalStalkCenter(sh.t);
            const rHost = evalStalkRadius(sh.t);
            const shelfPairs = [
                [0, 0],
                [sh.rShelf * 0.88, 0.02 * S],
                [sh.rShelf, sh.hShelf * 0.35],
                [sh.rShelf * 0.72, sh.hShelf * 0.82],
                [0, sh.hShelf]
            ];
            const shelfCap = markNamedPart(makeMesh(
                `stalk_shelf_cap_${si + 1}`,
                makeLatheProfile(shelfPairs, lodSeg(14, 10), [1.15, 1.0, 0.85]),
                matCap
            ));
            shelfCap.position.set(
                c[0] + Math.cos(sh.ang) * (rHost * 0.78 + sh.rShelf * 0.36),
                c[1],
                c[2] + Math.sin(sh.ang) * (rHost * 0.78 + sh.rShelf * 0.36)
            );
            shelfCap.rotation.set(0.08, -sh.ang, -0.06);
            animGroup.add(shelfCap);

            const shelfDot = makeMesh(
                `shelf_glow_dot_${si + 1}`,
                makeSmoothBlob(0.075 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleY: 0.5, seed: 101 + si }),
                matSporeGlow,
                false
            );
            shelfDot.position.set(
                shelfCap.position.x + Math.cos(sh.ang) * sh.rShelf * 0.28,
                shelfCap.position.y + sh.hShelf * 0.88,
                shelfCap.position.z + Math.sin(sh.ang) * sh.rShelf * 0.28
            );
            animGroup.add(shelfDot);
        }

        // 4B. Two Satellite Baby Mushrooms seated inside plinth footprint
        const babySpecs = [
            { bx: -0.96 * S, bz: 0.42 * S, h: 1.28 * S, rCapBaby: 0.56 * S, leanX: -0.22 * S, leanZ: 0.14 * S },
            { bx: 0.86 * S, bz: -0.46 * S, h: 1.02 * S, rCapBaby: 0.46 * S, leanX: 0.18 * S, leanZ: -0.14 * S }
        ];
        for (const [bi, b] of babySpecs.entries()) {
            const bBaseY = L.plinthH + 0.02 * S;
            const bPts = [
                [b.bx, bBaseY, b.bz],
                [b.bx + b.leanX * 0.45, bBaseY + b.h * 0.52, b.bz + b.leanZ * 0.45],
                [b.bx + b.leanX, bBaseY + b.h, b.bz + b.leanZ]
            ];
            const bStalk = makeMesh(
                `baby_mushroom_stalk_${bi + 1}`,
                makeTaperedTube(bPts, [0.15 * S, 0.10 * S, 0.12 * S], lodSeg(10, 8), lodSeg(8, 6)),
                matStalk
            );
            animGroup.add(bStalk);

            const bCapH = b.rCapBaby * 0.72;
            const bCapPairs = [
                [0, bCapH * 0.12],
                [b.rCapBaby * 0.92, 0],
                [b.rCapBaby * 1.0, bCapH * 0.28],
                [b.rCapBaby * 0.68, bCapH * 0.78],
                [0, bCapH]
            ];
            const bCap = markNamedPart(makeMesh(
                `baby_mushroom_cap_${bi + 1}`,
                makeLatheProfile(bCapPairs, lodSeg(14, 10)),
                matCap
            ));
            bCap.position.set(b.bx + b.leanX, bBaseY + b.h - 0.06 * S, b.bz + b.leanZ);
            bCap.rotation.set(b.leanZ * 0.35, 0, -b.leanX * 0.35);
            animGroup.add(bCap);

            const bSpot = makeMesh(
                `baby_cap_glow_${bi + 1}`,
                makeSmoothBlob(b.rCapBaby * 0.22, { wSeg: 6, hSeg: 5, amp: 0.08, scaleY: 0.5, seed: 130 + bi }),
                matSporeGlow,
                false
            );
            bSpot.position.set(bCap.position.x, bCap.position.y + bCapH * 0.96, bCap.position.z);
            animGroup.add(bSpot);
        }

        // 4C. Hanging Bioluminescent Spore Pods bridged to cap underside via tendrils
        const podPairs = [
            [0, -0.14 * S],
            [0.075 * S, -0.07 * S],
            [0.092 * S, 0.02 * S],
            [0.045 * S, 0.12 * S],
            [0, 0.16 * S]
        ];
        const podGeo = makeLatheProfile(podPairs, lodSeg(10, 8));
        const podAngles = [0.2, 1.35, 2.5, 3.65, 4.8, 5.75];
        for (const [pdi, ang] of podAngles.entries()) {
            const rHang = L.rCap * 0.74;
            const dropLen = (0.34 + (pdi % 3) * 0.14) * S;
            const topPt = [Math.cos(ang) * rHang, L.capH * 0.06, Math.sin(ang) * rHang];
            const botPt = [Math.cos(ang) * rHang, L.capH * 0.06 - dropLen, Math.sin(ang) * rHang];
            makeStrutBetween(`spore_tendril_${pdi + 1}`, topPt, botPt, 0.014 * S, matGills, {
                parent: capGroup, embed: 0.025 * S, radialSeg: 5, shadow: false
            });
            const podMesh = makeMesh(`hanging_spore_pod_${pdi + 1}`, podGeo, matSporeGlow, false);
            podMesh.position.set(botPt[0], botPt[1] - 0.08 * S, botPt[2]);
            capGroup.add(podMesh);
        }
        podGeo.dispose();

        // 4D. Floating Bioluminescent Spore Motes (explicitly allowFloat = true)
        const moteGeo = makeSmoothBlob(0.048 * S, { wSeg: 6, hSeg: 5, amp: 0.06, seed: 201 });
        const motePositions = [
            [L.rCap * 0.98, stalkTopY - 0.45 * S, 0.58 * S],
            [-L.rCap * 0.92, stalkTopY - 0.72 * S, -0.44 * S],
            [0.42 * S, stalkTopY + L.capH + 0.28 * S, L.rCap * 0.52],
            [-0.78 * S, stalkTopY - 1.35 * S, 0.88 * S],
            [0.95 * S, stalkTopY - 1.55 * S, -0.78 * S],
            [-0.25 * S, stalkTopY + L.capH + 0.42 * S, -0.62 * S]
        ];
        for (const [mi, mp] of motePositions.entries()) {
            const mote = makeMesh(`floating_spore_mote_${mi + 1}`, moteGeo, matSporeGlow, false);
            mote.position.set(mp[0], mp[1], mp[2]);
            mote.userData.allowFloat = true;
            animGroup.add(mote);
        }
        moteGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', capGroup, [0, L.capH + 0.02 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', capGroup, [0, -0.08 * S, L.rCap * 0.65], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });

    addAutoCollider(plinthMesh, { name: 'col_mushroom_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_mushroom_stalk',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.stalkCurveX * 0.5, stalkBaseY + L.stalkH * 0.5, L.stalkCurveZ * 0.5],
        radius: L.rStalkBase * 0.72,
        height: L.stalkH,
        axis: 'y',
        layer: 'foliage'
    });
    addAutoCollider(heroCap, { name: 'col_mushroom_cap', type: 'box', parentNode: capGroup, layer: 'foliage' });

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