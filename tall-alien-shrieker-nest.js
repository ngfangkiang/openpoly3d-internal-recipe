// Asset: tall_alien_shrieker_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tall_alien_shrieker_nest',
    name: 'Tall Alien Shrieker Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['alien_hive_spire', 'bioluminescent_sacs', 'equippable_sockets'],
    sceneTags: ['alien', 'shrieker', 'nest', 'hive', 'spire', 'exoplanet', 'bioluminescent', 'organic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chitin_amber', options: ['chitin_amber', 'void_violet', 'toxic_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 6.4, min: 4.8, max: 8.2, step: 0.2 },
        crownTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSatelliteSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Chitin Spire', values: { colorway: 'chitin_amber', accentColor: '', spireHeight: 6.4, crownTiers: 3, hasSatelliteSpire: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Brood Stalk', values: { colorway: 'chitin_amber', accentColor: '', spireHeight: 4.8, crownTiers: 2, hasSatelliteSpire: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Void Hive', values: { colorway: 'void_violet', accentColor: '', spireHeight: 8.2, crownTiers: 4, hasSatelliteSpire: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Spore Glow', values: { colorway: 'toxic_spore', accentColor: '#FF9E2C', spireHeight: 6.8, crownTiers: 3, hasSatelliteSpire: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Lone Obelisk', values: { colorway: 'void_violet', accentColor: '#FF3B6B', spireHeight: 7.4, crownTiers: 4, hasSatelliteSpire: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_spore_spewer', 'exoplanet_chitin_crawler', 'bioluminescent_egg_clutch', 'alien_crystal_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chitin_amber', 'void_violet', 'toxic_spore'], 'chitin_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.8, 8.2, 6.4);
    const crownTiers = clampInt(options.crownTiers, 2, 4, 3);
    const hasSatelliteSpire = options.hasSatelliteSpire !== undefined ? Boolean(options.hasSatelliteSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, crownTiers, hasSatelliteSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        chitin_amber: {
            soil: '#4B444E',
            chitin: '#6A4E42',
            cap: '#8E563B',
            spine: '#B98C62',
            glow: '#FF9E2C'
        },
        void_violet: {
            soil: '#363448',
            chitin: '#4C3D63',
            cap: '#6E457E',
            spine: '#9E7BB5',
            glow: '#FF3B6B'
        },
        toxic_spore: {
            soil: '#3B4540',
            chitin: '#485E4E',
            cap: '#3B7A57',
            spine: '#7EA37E',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chitin_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireH: spireHeight * S,
        crownTiers,
        hasSatelliteSpire,
        rPlinth: (hasSatelliteSpire ? 2.35 : 1.98) * S,
        plinthH: 0.42 * S,
        rStalkBase: 0.96 * S,
        rStalkWaist: 0.50 * S,
        rStalkUpper: 0.68 * S,
        rCapMax: 1.82 * S,
        rCapMin: 1.08 * S,
        satX: -1.16 * S,
        satZ: -0.62 * S,
        satH: spireHeight * 0.52 * S,
        rSatBase: 0.46 * S,
        rSatCap: 0.92 * S
    });

    const matSoil = makeMat('mat_nest_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matChitin = makeMat('mat_nest_chitin', 'organic_skin', {
        color: pal.chitin,
        roughness: 0.62,
        metalness: 0.06,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matCap = makeMat('mat_nest_cap', 'primary_surface', {
        color: pal.cap,
        roughness: 0.52,
        metalness: 0.08,
        microKind: 'scales',
        aoMode: 'warm'
    });
    const matSpine = makeMat('mat_nest_spine', 'secondary_trim', {
        color: pal.spine,
        roughness: 0.34,
        metalness: 0.16,
        microKind: 'horn_bone'
    });
    const matBiolum = makeMat('mat_nest_biolum', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matBiolum, { pulseHz: 0.65, pulseAmpRange: [0.72, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chitin_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_soil) matByName.mat_nest_soil.color.set(p.soil);
        if (matByName.mat_nest_chitin) matByName.mat_nest_chitin.color.set(p.chitin);
        if (matByName.mat_nest_cap) matByName.mat_nest_cap.color.set(p.cap);
        if (matByName.mat_nest_spine) matByName.mat_nest_spine.color.set(p.spine);
        if (matByName.mat_nest_biolum) {
            matByName.mat_nest_biolum.color.set(g);
            setDayEmissive(matByName.mat_nest_biolum, g, 0.28);
            setNightEmissive(matByName.mat_nest_biolum, g, 1.55);
        }
    });

    // 1. Alien Mycelial Crater Plinth (watertight closed lathe)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.24],
        [L.rPlinth * 0.94, L.plinthH * 0.68],
        [L.rPlinth * 0.84, L.plinthH * 0.95],
        [L.rPlinth * 0.56, L.plinthH * 1.04],
        [0, L.plinthH * 1.06]
    ];
    const plinthMesh = markNamedPart(makeMesh('shrieker_nest_plinth', makeLatheProfile(plinthProfile, lodSeg(22, 14)), matSoil));
    animGroup.add(plinthMesh);

    const crustRingProfile = [
        [0, L.plinthH * 0.72],
        [L.rStalkBase * 1.38, L.plinthH * 0.76],
        [L.rStalkBase * 1.44, L.plinthH * 0.98],
        [L.rStalkBase * 1.24, L.plinthH * 1.24],
        [L.rStalkBase * 0.96, L.plinthH * 1.34],
        [0, L.plinthH * 1.34]
    ];
    const crustCollar = makeMesh('shrieker_base_collar', makeLatheProfile(crustRingProfile, lodSeg(18, 12)), matChitin);
    animGroup.add(crustCollar);

    // 2. Main Tall Ribbed Chitin Stalk (gentle organic S-curve)
    const stalkBaseY = L.plinthH * 0.86;
    const stalkTopY = L.spireH - 0.32 * S;
    const stalkSpan = stalkTopY - stalkBaseY;
    const evalStalkCenter = (t) => [
        Math.sin(t * Math.PI * 1.15) * 0.14 * S,
        stalkBaseY + t * stalkSpan,
        Math.sin(t * Math.PI * 0.85) * 0.10 * S
    ];
    const evalStalkRadius = (t) => {
        if (t < 0.28) {
            const u = t / 0.28;
            return L.rStalkBase * (1 - u) + L.rStalkWaist * u + Math.sin(u * Math.PI) * 0.06 * S;
        }
        if (t < 0.72) {
            const u = (t - 0.28) / 0.44;
            return L.rStalkWaist + (L.rStalkUpper - L.rStalkWaist) * (u * u * 0.75);
        }
        const u = (t - 0.72) / 0.28;
        return L.rStalkUpper * (1 - u * 0.26);
    };

    const stalkPath = [];
    const stalkStations = [];
    const stalkSteps = 10;
    for (let i = 0; i <= stalkSteps; i++) {
        const t = i / stalkSteps;
        stalkPath.push(evalStalkCenter(t));
        const r = evalStalkRadius(t);
        const ribScale = 1 + Math.sin(t * Math.PI * 6) * 0.045;
        stalkStations.push({ t, profile: 'circle', scaleX: r * ribScale, scaleY: r * (1.02 - 0.04 * t) });
    }
    const mainStalk = markNamedPart(makeMesh('shrieker_main_stalk', makeLoftSurface(stalkPath, stalkStations, {
        tubularSeg: lodSeg(22, 14),
        radialSeg: lodSeg(16, 10),
        smoothCapNormals: true
    }), matChitin));
    animGroup.add(mainStalk);

    // 3. Flared Chitin Root Buttresses (6 curved structural ribs anchored into plinth)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.14;
        const c = Math.cos(ang), s = Math.sin(ang);
        const tHigh = 0.26 + (i % 2) * 0.08;
        const pHigh = evalStalkCenter(tHigh);
        const rHigh = evalStalkRadius(tHigh);
        const rOut = Math.min(L.rPlinth * 0.78, L.rStalkBase * 1.56 + (i % 2) * 0.16 * S);
        const pts = [
            [pHigh[0] + c * (rHigh * 0.65), pHigh[1], pHigh[2] + s * (rHigh * 0.65)],
            [pHigh[0] + c * (rHigh * 1.12), stalkBaseY + stalkSpan * (tHigh * 0.54), pHigh[2] + s * (rHigh * 1.12)],
            [c * (rOut * 0.82), L.plinthH * 1.18, s * (rOut * 0.82)],
            [c * rOut, L.plinthH * 0.66, s * rOut]
        ];
        const buttressGeo = makeTaperedTube(pts, [0.11 * S, 0.17 * S, 0.19 * S, 0.12 * S], lodSeg(12, 8), lodSeg(8, 6), {
            profile: 'd_trim', aspect: 1.25
        });
        const buttress = makeMesh(`root_buttress_${i + 1}`, buttressGeo, matChitin);
        animGroup.add(buttress);
    }

    // 4. Spiral Organic Tendril Veins wrapped cleanly on outer stalk radius
    for (let v = 0; v < 2; v++) {
        const y0 = stalkBaseY + stalkSpan * 0.14;
        const y1 = stalkBaseY + stalkSpan * 0.72;
        const ribbonGeo = wrapRibbonOnSurface((y) => {
            const t = Math.max(0, Math.min(1, (y - stalkBaseY) / stalkSpan));
            return evalStalkRadius(t) + 0.08 * S;
        }, y0, y1, {
            turns: 1.35,
            samples: lodSeg(26, 16),
            thickness: 0.075 * S,
            width: 0.13 * S,
            embed: 0.025 * S,
            startDeg: v * 180 + 25,
            profile: 'round'
        });
        const vein = makeMesh(`shrieker_spiral_tendril_${v + 1}`, ribbonGeo, matSpine);
        animGroup.add(vein);
    }

    // 5. Recessed Front Brood Maw / Spore Vent on Lower Stalk (+Z face)
    const mawT = 0.24;
    const mawCenter = evalStalkCenter(mawT);
    const mawWallZ = mawCenter[2] + evalStalkRadius(mawT);
    const mawPanelD = 0.28 * S;
    const mawRecessD = 0.14 * S;
    const mawMesh = markNamedPart(makeMesh('hive_brood_maw', makeRecessedPanel(
        0.64 * S, 0.86 * S, mawPanelD, 0.11 * S, mawRecessD, 0.025 * S
    ), matChitin));
    mawMesh.position.set(mawCenter[0], mawCenter[1], mawWallZ + mawPanelD * 0.5 - 0.08 * S);
    animGroup.add(mawMesh);

    const mawCore = makeMesh('hive_brood_maw_core', makeSmoothBlob(0.18 * S, {
        wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 1.45, scaleZ: 0.65
    }), matBiolum);
    mawCore.position.set(mawCenter[0], mawCenter[1], mawMesh.position.z + mawPanelD * 0.5 - mawRecessD + 0.04 * S);
    animGroup.add(mawCore);

    // 6. Layered Overhanging Fungal-Chitinous Nest Caps + Underside Gill Collars + Bioluminescent Brood Sacs
    const crownMeshes = [];
    let topCapY = stalkTopY;
    let topCapR = L.rCapMin;
    let topCapCenter = evalStalkCenter(1);

    const sacGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 0.92, scaleY: 1.32, scaleZ: 0.92 });

    for (let tier = 0; tier < L.crownTiers; tier++) {
        const frac = L.crownTiers === 1 ? 1 : tier / (L.crownTiers - 1);
        const tStalk = 0.54 + frac * 0.44;
        const cPos = evalStalkCenter(tStalk);
        const rCap = L.rCapMax - frac * (L.rCapMax - L.rCapMin) + (tier === 0 ? 0.08 * S : 0);
        const capH = (0.64 - frac * 0.12) * S;
        const rimDrop = 0.18 * S;

        const capProfile = [
            [0, -rimDrop * 0.45],
            [rCap * 0.42, -rimDrop * 0.35],
            [rCap * 0.84, -rimDrop * 0.85],
            [rCap * 1.0, -rimDrop * 0.55],
            [rCap * 0.96, capH * 0.14],
            [rCap * 0.72, capH * 0.58],
            [rCap * 0.36, capH * 0.88],
            [0, capH]
        ];
        const capMesh = markNamedPart(makeMesh(`shrieker_crown_tier_${tier + 1}`, makeLatheProfile(capProfile, lodSeg(20, 14)), matCap));
        const tiltX = (rand() - 0.5) * 0.09;
        const tiltZ = (rand() - 0.5) * 0.09;
        capMesh.position.set(cPos[0], cPos[1], cPos[2]);
        capMesh.rotation.set(tiltX, tier * 0.7, tiltZ);
        animGroup.add(capMesh);
        crownMeshes.push(capMesh);

        // Stepped underside chitin gill collar
        const gillProfile = [
            [0, -rimDrop * 0.75],
            [rCap * 0.54, -rimDrop * 0.65],
            [rCap * 0.60, -rimDrop * 0.22],
            [rCap * 0.38, 0.04 * S],
            [0, 0.04 * S]
        ];
        const gillMesh = makeMesh(`shrieker_gill_collar_${tier + 1}`, makeLatheProfile(gillProfile, lodSeg(16, 10)), matSpine);
        gillMesh.position.set(cPos[0], cPos[1], cPos[2]);
        gillMesh.rotation.set(tiltX, tier * 0.7, tiltZ);
        animGroup.add(gillMesh);
        crownMeshes.push(gillMesh);

        // Hanging bioluminescent brood sacs tucked under each overhanging cap
        const sacCount = tier === 0 ? 4 : 3;
        for (let b = 0; b < sacCount; b++) {
            const ang = (b / sacCount) * Math.PI * 2 + tier * 0.85;
            const rRing = rCap * 0.58;
            const sac = makeMesh(`brood_sac_t${tier + 1}_${b + 1}`, sacGeo, matBiolum);
            sac.position.set(
                cPos[0] + Math.cos(ang) * rRing,
                cPos[1] - rimDrop * 0.72 - 0.08 * S,
                cPos[2] + Math.sin(ang) * rRing
            );
            sac.rotation.set((rand() - 0.5) * 0.2, ang, (rand() - 0.5) * 0.2);
            animGroup.add(sac);
            crownMeshes.push(sac);
        }

        if (tier === L.crownTiers - 1) {
            topCapY = cPos[1] + capH;
            topCapR = rCap;
            topCapCenter = cPos;
        }
    }
    sacGeo.dispose();

    // 7. Crown Perch Horns / Acoustic Spines (around top & mid crown for silhouette & back_34)
    for (let h = 0; h < 6; h++) {
        const ang = (h / 6) * Math.PI * 2 + 0.35;
        const c = Math.cos(ang), s = Math.sin(ang);
        const rStart = topCapR * 0.44;
        const rTip = topCapR * 1.18 + (h % 2) * 0.16 * S;
        const hLift = (0.58 + (h % 2) * 0.24) * S;
        const hornPts = [
            [topCapCenter[0] + c * rStart, topCapY - 0.24 * S, topCapCenter[2] + s * rStart],
            [topCapCenter[0] + c * (rStart + (rTip - rStart) * 0.52), topCapY + hLift * 0.42, topCapCenter[2] + s * (rStart + (rTip - rStart) * 0.52)],
            [topCapCenter[0] + c * rTip, topCapY + hLift, topCapCenter[2] + s * rTip]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.10 * S, 0.075 * S, 0.025 * S], lodSeg(10, 6), lodSeg(7, 5));
        const horn = makeMesh(`perch_horn_${h + 1}`, hornGeo, matSpine);
        animGroup.add(horn);
        crownMeshes.push(horn);
    }

    // 8. Top-Down Focal Crown Spore Vent & 512px Exoplanet Bio-Ring Decal
    const ventProfile = [
        [0, 0],
        [0.44 * S, 0],
        [0.48 * S, 0.18 * S],
        [0.36 * S, 0.28 * S],
        [0.24 * S, 0.22 * S],
        [0, 0.20 * S]
    ];
    const topVent = markNamedPart(makeMesh('crown_top_vent', makeLatheProfile(ventProfile, lodSeg(16, 10)), matChitin));
    topVent.position.set(topCapCenter[0], topCapY - 0.10 * S, topCapCenter[2]);
    animGroup.add(topVent);
    crownMeshes.push(topVent);

    const sporeCrestMat = makeCanvasDecal('mat_spore_crest', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = pal.soil;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.spine;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * w * 0.33, cy + Math.sin(a) * w * 0.33, w * 0.045, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('crown_vent_decal', topVent, sporeCrestMat, [0.58 * S, 0.58 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 9. Hero Asymmetry: Leaning Satellite Daughter Spire + Chitin Webbing Struts
    const satMeshes = [];
    if (L.hasSatelliteSpire) {
        const satBaseY = L.plinthH * 0.82;
        const satTopX = L.satX - 0.32 * S;
        const satTopZ = L.satZ - 0.18 * S;
        const satTopY = satBaseY + L.satH;

        const satPts = [
            [L.satX, satBaseY, L.satZ],
            [L.satX - 0.10 * S, satBaseY + L.satH * 0.46, L.satZ - 0.06 * S],
            [satTopX, satTopY, satTopZ]
        ];
        const satStalk = markNamedPart(makeMesh('shrieker_daughter_spire', makeTaperedTube(
            satPts, [L.rSatBase, L.rSatBase * 0.62, L.rSatBase * 0.72], lodSeg(14, 10), lodSeg(12, 8)
        ), matChitin));
        animGroup.add(satStalk);
        satMeshes.push(satStalk);

        const satCapProfile = [
            [0, -0.10 * S],
            [L.rSatCap * 0.85, -0.14 * S],
            [L.rSatCap, -0.04 * S],
            [L.rSatCap * 0.72, 0.28 * S],
            [0, 0.44 * S]
        ];
        const satCap = makeMesh('shrieker_daughter_cap', makeLatheProfile(satCapProfile, lodSeg(16, 10)), matCap);
        satCap.position.set(satTopX, satTopY - 0.04 * S, satTopZ);
        satCap.rotation.set(-0.08, 0.4, 0.12);
        animGroup.add(satCap);
        satMeshes.push(satCap);

        // Chitin webbing bridges linking main stalk to daughter spire
        const linkA = evalStalkCenter(0.32);
        const linkB = evalStalkCenter(0.50);
        satMeshes.push(makeStrutBetween('hive_bridge_low', [linkA[0], linkA[1], linkA[2]], [L.satX - 0.10 * S, satBaseY + L.satH * 0.48, L.satZ - 0.06 * S], [0.11 * S, 0.085 * S], matChitin, { parent: animGroup, embed: 0.08 * S }));
        satMeshes.push(makeStrutBetween('hive_bridge_high', [linkB[0], linkB[1], linkB[2]], [satTopX, satTopY - 0.16 * S, satTopZ], [0.095 * S, 0.075 * S], matSpine, { parent: animGroup, embed: 0.08 * S }));

        // Daughter brood sacs
        const satSacGeo = makeSmoothBlob(0.15 * S, { wSeg: 9, hSeg: 7, amp: 0.10, scaleY: 1.25 });
        for (let b = 0; b < 2; b++) {
            const ang = b * Math.PI + 0.6;
            const sSac = makeMesh(`daughter_brood_sac_${b + 1}`, satSacGeo, matBiolum);
            sSac.position.set(satTopX + Math.cos(ang) * L.rSatCap * 0.52, satTopY - 0.18 * S, satTopZ + Math.sin(ang) * L.rSatCap * 0.52);
            animGroup.add(sSac);
            satMeshes.push(sSac);
        }
        satSacGeo.dispose();
    }

    // 10. Porous Alien Rocks & Ground Spore Pods (clamped strictly inside plinth footprint)
    const rockGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.12 * S, 0], r: 0.28 * S },
        { op: 'add', pos: [0.14 * S, 0.24 * S, 0.06 * S], r: 0.18 * S },
        { op: 'sub', pos: [-0.08 * S, 0.22 * S, 0.18 * S], r: 0.11 * S }
    ], { resolution: 14, blend: 0.10, noiseAmp: 0.025, seed: 17 }));

    const rockPlacements = [
        [1.18 * S, 0.88 * S, 0.95, 0.3],
        [-0.86 * S, 1.12 * S, 0.82, 1.9],
        [1.04 * S, -1.02 * S, 0.88, 3.8]
    ];
    for (let i = 0; i < rockPlacements.length; i++) {
        const [rx, rz, rSc, ry] = rockPlacements[i];
        const rock = makeMesh(`alien_porous_rock_${i + 1}`, rockGeo, matSoil);
        rock.position.set(rx, L.plinthH * 0.82, rz);
        rock.rotation.y = ry;
        rock.scale.setScalar(rSc);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const podBaseGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.05 * S, 1, 2.4);
    const podBulbGeo = makeSmoothBlob(0.14 * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleY: 1.35 });
    const podCoords = [
        [0.84 * S, 1.24 * S],
        [-0.42 * S, 1.38 * S],
        [1.36 * S, -0.24 * S],
        [-1.18 * S, 0.62 * S]
    ];
    for (let i = 0; i < podCoords.length; i++) {
        const [px, pz] = podCoords[i];
        const podCup = makeMesh(`spore_pod_cup_${i + 1}`, podBaseGeo, matChitin);
        podCup.position.set(px, L.plinthH * 0.94, pz);
        podCup.rotation.y = i * 1.1;
        const podGlow = makeMesh(`spore_pod_bulb_${i + 1}`, podBulbGeo, matBiolum);
        podGlow.position.set(px, L.plinthH * 0.94 + 0.15 * S, pz);
        animGroup.add(podCup, podGlow);
    }
    podBaseGeo.dispose();
    podBulbGeo.dispose();

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [topCapCenter[0], topCapY + 0.22 * S, topCapCenter[2]], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });
    addSocket('familiar_perch', animGroup, [topCapCenter[0] + topCapR * 0.68, topCapY - 0.10 * S, topCapCenter[2] + topCapR * 0.42], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, crustCollar], { name: 'col_nest_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([mainStalk, mawMesh], { name: 'col_nest_stalk', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownMeshes, { name: 'col_nest_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (L.hasSatelliteSpire && satMeshes.length > 0) {
        addAutoCollider(satMeshes, { name: 'col_nest_satellite', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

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