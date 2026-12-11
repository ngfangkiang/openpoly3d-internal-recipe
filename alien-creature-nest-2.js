// Asset: alien_creature_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Diorama: Sculpted exoplanet brood crater, chitinous rib arches, incubating eggs & asymmetric brood spire
// Archetype: #15 nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'alien_creature_nest',
    name: 'Alien Creature Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['organic_habitat', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'nest', 'hive', 'eggs', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_violet', options: ['biolum_violet', 'acid_chitin', 'crimson_hive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestRadius: { type: 'number', group: 'proportion', default: 1.9, min: 1.5, max: 2.3, step: 0.2 },
        eggCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasBroodSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Violet Brood Nest', values: { colorway: 'biolum_violet', accentColor: '', nestRadius: 1.9, eggCount: 4, hasBroodSpire: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Hatchery Pod', values: { colorway: 'biolum_violet', accentColor: '', nestRadius: 1.5, eggCount: 2, hasBroodSpire: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Queen Hive', values: { colorway: 'crimson_hive', accentColor: '', nestRadius: 2.3, eggCount: 6, hasBroodSpire: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'acid_chitin', accentColor: '#00E5FF', nestRadius: 1.9, eggCount: 5, hasBroodSpire: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Crater Clutch', values: { colorway: 'crimson_hive', accentColor: '#FF9E2C', nestRadius: 2.1, eggCount: 3, hasBroodSpire: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_spore_tree', 'alien_crystal_cluster', 'alien_hatchling_pet', 'alien_bio_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeLatheProfile, makeImplicitBlob, makeTaperedTube, makeSmoothBlob,
        makeRecessedPanel, makeRoundedBox, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_violet', 'acid_chitin', 'crimson_hive'], 'biolum_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestRadius = clamp(options.nestRadius, 1.5, 2.3, 1.9);
    const eggCount = clampInt(options.eggCount, 2, 6, 4);
    const hasBroodSpire = options.hasBroodSpire !== undefined ? Boolean(options.hasBroodSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nestRadius, eggCount, hasBroodSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_violet: { basalt: '#434556', chitin: '#5D487A', rib: '#3B2C52', membrane: '#8A639E', egg: '#CFE9E4', eggCap: '#3E8C88', glow: '#00E5FF' },
        acid_chitin: { basalt: '#3F4A46', chitin: '#496E52', rib: '#2C4736', membrane: '#7E9C5C', egg: '#E6F0C2', eggCap: '#4E8F3D', glow: '#A8FF3E' },
        crimson_hive: { basalt: '#4A3E42', chitin: '#7A3B48', rib: '#4C232E', membrane: '#A35A52', egg: '#F4DFC8', eggCap: '#A8423B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        eggCount,
        hasBroodSpire,
        rNest: nestRadius * S,
        rPlinth: (nestRadius + 0.34) * S,
        plinthH: 0.28 * S,
        craterH: 0.62 * S,
        rCraterInner: nestRadius * 0.60 * S,
        bedY: 0.42 * S,
        rSpireBase: 0.48 * S,
        spireH: 2.35 * S,
        rEggBase: 0.24 * S,
        eggH: 0.58 * S
    });

    const matBasalt = makeMat('mat_nest_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matChitin = makeMat('mat_nest_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.62, metalness: 0.06, microKind: 'scales', aoMode: 'cool'
    });
    const matRib = makeMat('mat_nest_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.54, metalness: 0.08, microKind: 'horn_bone'
    });
    const matMembrane = makeMat('mat_nest_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matEggShell = makeMat('mat_egg_shell', 'primary_surface', {
        color: pal.egg, roughness: 0.26, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.22
    });
    const matEggCap = makeMat('mat_egg_cap', 'glass_clear', {
        color: pal.eggCap, roughness: 0.14, metalness: 0.18, clearcoat: 0.6, clearcoatRoughness: 0.12
    });
    const matBioGlow = makeMat('mat_nest_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matBioGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_basalt) matByName.mat_nest_basalt.color.set(p.basalt);
        if (matByName.mat_nest_chitin) matByName.mat_nest_chitin.color.set(p.chitin);
        if (matByName.mat_nest_rib) matByName.mat_nest_rib.color.set(p.rib);
        if (matByName.mat_nest_membrane) matByName.mat_nest_membrane.color.set(p.membrane);
        if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.egg);
        if (matByName.mat_egg_cap) matByName.mat_egg_cap.color.set(p.eggCap);
        if (matByName.mat_nest_bio_glow) {
            matByName.mat_nest_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_bio_glow, g, 0.28);
            setNightEmissive(matByName.mat_nest_bio_glow, g, 1.45);
        }
    });

    // 1. Grounded Exoplanet Basalt Plinth (watertight closed lathe solid, y >= 0)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.98, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.95, L.plinthH * 0.85],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('nest_basalt_plinth', makeLatheProfile(plinthPts, 20), matBasalt));
    animGroup.add(plinthMesh);

    // 2. Porous Organic Hive Crater Rim via makeImplicitBlob (additive ring lobes + subtractive central brood bowl)
    const blobPrims = [];
    const lobeCount = 8;
    for (let i = 0; i < lobeCount; i++) {
        const ang = (i / lobeCount) * Math.PI * 2 + 0.18;
        const rRing = L.rNest * 0.72;
        const lobeR = L.rNest * (0.28 + (i % 2) * 0.045);
        const lobeY = 0.24 * S + (i % 3) * 0.04 * S;
        blobPrims.push({ op: 'add', pos: [Math.cos(ang) * rRing, lobeY, Math.sin(ang) * rRing], r: lobeR });
    }
    blobPrims.push({ op: 'add', pos: [0, 0.12 * S, 0], r: L.rNest * 0.74 });
    blobPrims.push({ op: 'sub', pos: [0, 0.62 * S, 0], r: L.rCraterInner * 1.02 });
    const craterGeo = makeImplicitBlob(blobPrims, { resolution: 20, blend: 0.24 * S, noiseAmp: 0.032 * S, noiseFreq: 2.2, creaseAO: 0.36 });
    const craterMesh = markNamedPart(makeMesh('nest_crater_mound', craterGeo, matChitin));
    craterMesh.position.set(0, L.plinthH - 0.04 * S, 0);
    animGroup.add(craterMesh);

    // 3. Soft Organic Brood Bed & Webbing Cushion inside Crater
    const bedPts = [
        [0, 0],
        [L.rCraterInner * 0.96, 0],
        [L.rCraterInner * 0.92, 0.12 * S],
        [L.rCraterInner * 0.55, 0.16 * S],
        [0, 0.14 * S]
    ];
    const broodBed = markNamedPart(makeMesh('nest_brood_bed', makeLatheProfile(bedPts, 18), matMembrane));
    broodBed.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(broodBed);

    // 4. Sculpted Chitinous Rib Arches & Flared Root Buttresses (360-degree silhouette polish)
    const ribCount = 6;
    const nodeGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 }));
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2 + 0.35;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const rFoot = Math.min(L.rPlinth - 0.14 * S, L.rNest * 0.96);
        const rPeak = L.rNest * 0.78;
        const rTip = L.rCraterInner * 0.82;
        const hPeak = L.plinthH + L.craterH * (1.28 + (i % 2) * 0.24);
        const ribPts = [
            [cosA * rFoot, L.plinthH - 0.05 * S, sinA * rFoot],
            [cosA * (rFoot * 0.94), L.plinthH + L.craterH * 0.58, sinA * (rFoot * 0.94)],
            [cosA * rPeak, hPeak, sinA * rPeak],
            [cosA * rTip, hPeak - 0.16 * S, sinA * rTip]
        ];
        const ribRadii = [0.16 * S, 0.125 * S, 0.092 * S, 0.042 * S];
        const ribMesh = makeMesh(`nest_chitin_rib_${i + 1}`, makeTaperedTube(ribPts, ribRadii, 12, 8, { capEnds: true }), matRib);
        animGroup.add(ribMesh);

        const ridgeNode = makeMesh(`nest_rib_node_${i + 1}`, nodeGeo, matChitin);
        ridgeNode.position.set(cosA * rPeak, hPeak + 0.02 * S, sinA * rPeak);
        ridgeNode.rotation.set((rand() - 0.5) * 0.2, -ang, (rand() - 0.5) * 0.2);
        animGroup.add(ridgeNode);
    }
    nodeGeo.dispose();

    // 5. Incubating Alien Eggs + Silk Cushions (Driven by structure knob: eggCount)
    const eggPts = [
        [0, 0],
        [L.rEggBase * 0.78, 0.05 * S],
        [L.rEggBase, L.eggH * 0.34],
        [L.rEggBase * 0.88, L.eggH * 0.68],
        [L.rEggBase * 0.52, L.eggH * 0.92],
        [0, L.eggH]
    ];
    const eggGeo = makeLatheProfile(eggPts, 14);
    const capPts = [
        [0, L.eggH * 0.74],
        [L.rEggBase * 0.78, L.eggH * 0.76],
        [L.rEggBase * 0.56, L.eggH * 0.94],
        [0, L.eggH * 1.03]
    ];
    const eggCapGeo = makeLatheProfile(capPts, 12);
    const cushionGeo = makeSmoothBlob(L.rEggBase * 1.12, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.12 });

    const eggRingR = L.eggCount <= 2 ? L.rCraterInner * 0.36 : L.rCraterInner * 0.48;
    const outerCount = L.eggCount >= 4 ? L.eggCount - 1 : L.eggCount;
    for (let e = 0; e < L.eggCount; e++) {
        const isCenter = L.eggCount >= 4 && e === 0;
        const idx = isCenter ? 0 : (L.eggCount >= 4 ? e - 1 : e);
        const ang = (idx / Math.max(1, outerCount)) * Math.PI * 2 + 0.42;
        const ex = isCenter ? 0.04 * S : Math.cos(ang) * eggRingR;
        const ez = isCenter ? 0.02 * S : Math.sin(ang) * eggRingR;
        const eggScale = isCenter ? 1.16 : (0.86 + (e % 3) * 0.08);
        const tiltX = isCenter ? 0.08 : (rand() - 0.5) * 0.28;
        const tiltZ = isCenter ? -0.06 : (rand() - 0.5) * 0.28;

        const eggCushion = makeMesh(`egg_cushion_${e + 1}`, cushionGeo, matMembrane);
        eggCushion.position.set(ex, L.bedY - 0.03 * S, ez);
        eggCushion.scale.setScalar(eggScale);
        animGroup.add(eggCushion);

        const eggBody = markNamedPart(makeMesh(`alien_egg_${e + 1}`, eggGeo, matEggShell));
        eggBody.position.set(ex, L.bedY - 0.04 * S, ez);
        eggBody.rotation.set(tiltX, ang, tiltZ);
        eggBody.scale.setScalar(eggScale);
        animGroup.add(eggBody);

        const eggCrown = makeMesh(`alien_egg_cap_${e + 1}`, eggCapGeo, matEggCap);
        eggCrown.position.copy(eggBody.position);
        eggCrown.rotation.copy(eggBody.rotation);
        eggCrown.scale.setScalar(eggScale);
        animGroup.add(eggCrown);
    }
    eggGeo.dispose(); eggCapGeo.dispose(); cushionGeo.dispose();

    // 6. Localized Bioluminescent Nectar Cysts (<= 10% surface area, tucked into crater crevices)
    const cystGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.22, scaleZ: 1.0 });
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2 + 0.82;
        const rc = L.rCraterInner * 0.88;
        const cyst = makeMesh(`bio_nectar_cyst_${c + 1}`, cystGeo, matBioGlow, false);
        cyst.position.set(Math.cos(ang) * rc, L.bedY + 0.06 * S, Math.sin(ang) * rc);
        cyst.rotation.set((rand() - 0.5) * 0.25, ang, (rand() - 0.5) * 0.25);
        animGroup.add(cyst);
    }
    cystGeo.dispose();

    // 7. Front Xenobiology Chitin Glyph Plaque (512px circular canvas decal, zero overhang)
    const frontPlaque = markNamedPart(makeMesh('nest_front_plaque', makeRecessedPanel(0.58 * S, 0.52 * S, 0.16 * S, 0.06 * S, 0.06 * S, 0.02 * S), matRib));
    frontPlaque.position.set(0, L.plinthH + 0.28 * S, L.rNest * 0.88);
    frontPlaque.rotation.x = -0.22;
    animGroup.add(frontPlaque);

    const glyphDecalMat = makeCanvasDecal('mat_nest_xeno_glyph', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.rib;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * h * 0.18);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('nest_front_glyph_decal', frontPlaque, glyphDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 8. Grounded Exoplanet Rocks & Alien Moss Scatter (clamped strictly inside plinth footprint)
    const pebbleGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0 }));
    for (let p = 0; p < 5; p++) {
        const ang = (p / 5) * Math.PI * 2 + 0.12;
        const rp = Math.min(L.rPlinth - 0.26 * S, L.rNest * 0.96);
        const peb = makeMesh(`exo_basalt_rock_${p + 1}`, pebbleGeo, matBasalt);
        peb.position.set(Math.cos(ang) * rp, L.plinthH + 0.02 * S, Math.sin(ang) * rp);
        peb.rotation.set((rand() - 0.5) * 0.16, ang + rand() * 1.4, (rand() - 0.5) * 0.16);
        peb.scale.setScalar(0.82 + (p % 3) * 0.16);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 9. Hero Asymmetric Brood Spire, Sentinel Arch & Spore Pods (Driven by structure knob: hasBroodSpire)
    let roofMountY = L.plinthH + L.craterH + 0.32 * S;
    let roofMountX = 0;
    let roofMountZ = 0;

    if (L.hasBroodSpire) {
        const spAng = -Math.PI * 0.72;
        const rSpDist = Math.min(L.rPlinth - L.rSpireBase - 0.10 * S, L.rNest * 0.68);
        const spX = Math.cos(spAng) * rSpDist;
        const spZ = Math.sin(spAng) * rSpDist;
        const spBaseY = L.plinthH - 0.04 * S;

        const spirePts = [
            [spX, spBaseY, spZ],
            [spX * 0.96, spBaseY + L.spireH * 0.36, spZ * 0.96],
            [spX * 0.82, spBaseY + L.spireH * 0.72, spZ * 0.82],
            [spX * 0.66, spBaseY + L.spireH, spZ * 0.66]
        ];
        const spireRadii = [L.rSpireBase, L.rSpireBase * 0.76, L.rSpireBase * 0.52, L.rSpireBase * 0.32];
        const spireMesh = markNamedPart(makeMesh('nest_brood_spire', makeTaperedTube(spirePts, spireRadii, 16, 12, { capEnds: true }), matChitin));
        animGroup.add(spireMesh);

        const tipX = spirePts[3][0], tipY = spirePts[3][1], tipZ = spirePts[3][2];
        const crownCollar = makeMesh('spire_vent_collar', makeRoundedBox(L.rSpireBase * 0.92, 0.20 * S, L.rSpireBase * 0.92, 0.06 * S, 2, 2.4), matRib);
        crownCollar.position.set(tipX, tipY - 0.04 * S, tipZ);
        crownCollar.rotation.set(0.18, spAng, -0.14);
        animGroup.add(crownCollar);

        const spireCore = markNamedPart(makeMesh('spire_bio_core', makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 }), matBioGlow, false));
        spireCore.position.set(tipX, tipY + 0.12 * S, tipZ);
        animGroup.add(spireCore);

        const archEndAng = spAng + Math.PI * 0.52;
        const rArchEnd = L.rNest * 0.76;
        const sentinelPts = [
            [spX * 0.88, spBaseY + L.spireH * 0.56, spZ * 0.88],
            [(spX + Math.cos(archEndAng) * rArchEnd) * 0.52, spBaseY + L.spireH * 0.88, (spZ + Math.sin(archEndAng) * rArchEnd) * 0.52],
            [Math.cos(archEndAng) * rArchEnd, L.plinthH + 0.04 * S, Math.sin(archEndAng) * rArchEnd]
        ];
        const sentinelArch = markNamedPart(makeMesh('nest_sentinel_arch', makeTaperedTube(sentinelPts, [0.14 * S, 0.105 * S, 0.15 * S], 14, 8, { capEnds: true }), matRib));
        animGroup.add(sentinelArch);

        const sporeCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.09 * S], [0.12 * S, 0.18 * S], [0, 0.20 * S]
        ], 12);
        for (const [si, sAngOff, sH, sScale] of [[1, 0.62, 0.72 * S, 1.0], [2, -0.58, 0.56 * S, 0.82]]) {
            const sa = spAng + sAngOff;
            const rs = Math.min(L.rPlinth - 0.28 * S, L.rNest * 0.86);
            const sx = Math.cos(sa) * rs, sz = Math.sin(sa) * rs;
            const stalkPts = [
                [sx, L.plinthH - 0.04 * S, sz],
                [sx * 1.05, L.plinthH + sH * 0.55, sz * 1.05],
                [sx * 0.96, L.plinthH + sH, sz * 0.96]
            ];
            const stalk = makeMesh(`spore_stalk_${si}`, makeTaperedTube(stalkPts, [0.068 * S, 0.048 * S, 0.036 * S], 8, 7, { capEnds: true }), matMembrane);
            const cap = makeMesh(`spore_cap_${si}`, sporeCapGeo, matEggCap);
            cap.position.set(stalkPts[2][0], stalkPts[2][1] - 0.03 * S, stalkPts[2][2]);
            cap.rotation.set((rand() - 0.5) * 0.24, sa, (rand() - 0.5) * 0.24);
            cap.scale.setScalar(sScale);
            animGroup.add(stalk, cap);
        }
        sporeCapGeo.dispose();

        roofMountX = tipX;
        roofMountY = tipY + 0.28 * S;
        roofMountZ = tipZ;
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [roofMountX, roofMountY, roofMountZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('egg_cradle', animGroup, [0, L.bedY + 0.12 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_alien_nest_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}