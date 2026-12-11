// Asset: arcane_mage_robe | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted archmage robe mantle with high standing collar, shoulder capelet, front stoles,
// and 3-bone skinned flowing cloak with bifurcated hem corners and asymmetric scroll-ribbon.

export const meta = {
    id: 'arcane_mage_robe',
    name: 'Arcane Mage Robe',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_robe_mantle', 'arcane_collar'],
    sceneTags: ['mage', 'robe', 'cape_gear', 'wearable', 'fantasy', 'arcane', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pyromancer', 'emerald_druid'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        robeLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.25, step: 0.1 },
        drapeSpread: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasArcaneStoles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage', values: { colorway: 'astral_indigo', pauldronsTier: 1, robeLength: 1.05, drapeSpread: 0.0, hasArcaneStoles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Mantle', values: { colorway: 'emerald_druid', pauldronsTier: 1, robeLength: 0.85, drapeSpread: 0.2, hasArcaneStoles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Battlemage', values: { colorway: 'crimson_pyromancer', pauldronsTier: 3, robeLength: 1.25, drapeSpread: 0.4, hasArcaneStoles: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Casting', values: { colorway: 'astral_indigo', pauldronsTier: 2, robeLength: 1.15, drapeSpread: 0.6, hasArcaneStoles: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scholar Capelet', values: { colorway: 'crimson_pyromancer', pauldronsTier: 2, robeLength: 0.95, drapeSpread: 0.0, hasArcaneStoles: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wizard_pointed_hat', 'arcane_spellbook_tome', 'crystal_mage_staff', 'alchemist_potion_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSubdividedSheet, makeCurvedPatch, makeFaceted,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup, registerJoint,
        bindAutoSkinByAxis, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pyromancer', 'emerald_druid'], 'astral_indigo');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const robeLength = clamp(options.robeLength, 0.85, 1.25, 1.05);
    const drapeSpread = clamp(options.drapeSpread, 0.0, 1.0, 0.0);
    const hasArcaneStoles = options.hasArcaneStoles !== undefined ? Boolean(options.hasArcaneStoles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, robeLength, drapeSpread, hasArcaneStoles, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { robe: '#263B7A', lining: '#4F2D7F', gold: '#D4A24C', leather: '#5A3A22', gem: '#00E5FF', rune: '#7FEFFF' },
        crimson_pyromancer: { robe: '#8B2332', lining: '#3B1D2A', gold: '#DFA848', leather: '#4B2E1E', gem: '#FF9E2C', rune: '#FFD27A' },
        emerald_druid: { robe: '#255C45', lining: '#3B6E4C', gold: '#CCA04E', leather: '#5C4028', gem: '#66FFAA', rune: '#B8FFD9' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.21 * S, (clr.collarHalfW || 0.23) * S),
        archLiftY: Math.max(0.045 * S, (clr.shoulderArchLiftY || 0.055) * S),
        backClearZ: Math.max(0.048 * S, (clr.backClearZ || 0.058) * S),
        capeH: 0.96 * S * robeLength,
        capeW: Math.max(0.46 * S, (clr.collarHalfW || 0.23) * 2.15 * S),
        collarH: 0.165 * S,
        mantleDropY: 0.22 * S,
        frontSpanZ: 0.24 * S + (pauldronsTier - 1) * 0.025 * S,
        stoleLen: 0.54 * S * robeLength
    });

    const matRobe = makeMat('mat_robe_cloth', 'primary_surface', {
        color: pal.robe, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLining = makeMat('mat_robe_lining', 'cloth_accent', {
        color: pal.lining, roughness: 0.70, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matGold = makeMat('mat_gold_filigree', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matParchment = makeMat('mat_scroll_parchment', 'secondary_trim', {
        color: '#F3E5C8', roughness: 0.80, metalness: 0.0
    });
    const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalBackRune = makeCanvasDecal('decal_arcane_back_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.026;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.rune;
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        // 8-point celestial star
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rOut * 0.74 : rOut * 0.30;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        // Crescent moon & inner dots
        ctx.fillStyle = pal.gold;
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rOut * 0.89, cy + Math.sin(ang) * rOut * 0.89, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.42, metalness: 0.35,
        emissive: pal.rune, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.rune, nightEmissiveIntensity: 0.95
    });

    const decalCollarEmblem = makeCanvasDecal('decal_collar_crescent', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0.25 * Math.PI, 1.75 * Math.PI);
        ctx.stroke();
        ctx.fillStyle = pal.rune;
        ctx.beginPath();
        ctx.arc(cx + w * 0.08, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.38, metalness: 0.40,
        emissive: pal.rune, emissiveIntensity: nightMode ? 0.8 : 0.1,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.1,
        nightEmissive: pal.rune, nightEmissiveIntensity: 0.8
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_robe_cloth) matByName.mat_robe_cloth.color.set(p.robe);
        if (matByName.mat_robe_lining) matByName.mat_robe_lining.color.set(p.lining);
        if (matByName.mat_gold_filigree) matByName.mat_gold_filigree.color.set(p.gold);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_arcane_gem) {
            matByName.mat_arcane_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_arcane_gem, p.gem, 0.28);
            setNightEmissive(matByName.mat_arcane_gem, p.gem, 1.45);
        }
    });

    // 1. Rigid Collar & Mantle Root Pivot
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.archLiftY, 0], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    // Sculpted horseshoe shoulder arch path (local -X = Left, +X = Right, +Z = Back outward, -Z = Front)
    const archSteps = 12;
    const collarBasePts = [];
    const collarTopPts = [];
    const mantlePathPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = -Math.PI * 0.62 + u * Math.PI * 1.24; // 0 = +Z back center, ±112 deg = front shoulders
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const backWeight = Math.max(0, cz);
        const rx = L.collarHalfW * 0.72;
        const rz = L.backClearZ + 0.055 * S;
        collarBasePts.push([sx * rx, 0.006 * S, cz * rz - 0.015 * S]);
        collarTopPts.push([sx * (rx + 0.048 * S), L.collarH * (0.35 + 0.65 * backWeight), cz * (rz + 0.052 * S) - 0.012 * S]);
        mantlePathPts.push([
            sx * (L.collarHalfW * 1.06),
            -0.028 * S - 0.02 * S * (1 - backWeight),
            cz * (L.backClearZ + 0.085 * S) - 0.022 * S
        ]);
    }

    // High standing mage collar outer wall (ribbon-like loft along arch)
    const collarStations = [];
    const collarOuterPath = [];
    const collarInnerPath = [];
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = -Math.PI * 0.62 + u * Math.PI * 1.24;
        const backW = Math.max(0, Math.cos(ang));
        const hLocal = L.collarH * (0.32 + 0.68 * backW);
        const pBase = collarBasePts[i];
        const pTop = collarTopPts[i];
        collarOuterPath.push([
            (pBase[0] + pTop[0]) * 0.5,
            (pBase[1] + pTop[1]) * 0.5,
            (pBase[2] + pTop[2]) * 0.5
        ]);
        collarInnerPath.push([
            (pBase[0] + pTop[0]) * 0.46,
            (pBase[1] + pTop[1]) * 0.48,
            (pBase[2] + pTop[2]) * 0.46 - 0.012 * S * backW
        ]);
        collarStations.push({
            t: u,
            profile: 'rect',
            scaleX: hLocal * 0.52,
            scaleY: 0.014 * S
        });
    }

    const highCollarMesh = markNamedPart(makeMesh(
        'mage_high_collar',
        makeLoftSurface(collarOuterPath, collarStations, { tubularSeg: 22, radialSeg: 8, normalHint: [0, 1, 0] }),
        matRobe
    ));
    collarClaspPivot.add(highCollarMesh);

    const collarLiningStations = collarStations.map(st => ({
        t: st.t, profile: 'rect', scaleX: st.scaleX * 0.88, scaleY: 0.008 * S
    }));
    const collarLiningMesh = makeMesh(
        'mage_collar_lining',
        makeLoftSurface(collarInnerPath, collarLiningStations, { tubularSeg: 20, radialSeg: 8, normalHint: [0, 1, 0] }),
        matLining
    );
    collarClaspPivot.add(collarLiningMesh);

    // Gilded rim piping along top edge of high collar
    const collarGoldTrim = markNamedPart(makeMesh(
        'collar_gold_trim',
        makeTaperedTube(collarTopPts, [0.009 * S, 0.014 * S, 0.014 * S, 0.009 * S], 24, 8),
        matGold
    ));
    collarClaspPivot.add(collarGoldTrim);

    // Back collar crest emblem pad + decal (+Z outward face)
    const collarCrestPad = makeMesh(
        'collar_crest_pad',
        makeRoundedBox(0.085 * S, 0.085 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matRobe
    );
    collarCrestPad.position.set(0, L.collarH * 0.54, L.backClearZ + 0.072 * S);
    collarCrestPad.rotation.x = -0.24;
    collarClaspPivot.add(collarCrestPad);
    mountSurfaceDecal('decal_collar_sigil', collarCrestPad, decalCollarEmblem, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Layered Upper Shoulder Mantle / Capelet
    const mantleStations = mantlePathPts.map((_, idx) => {
        const u = idx / archSteps;
        const centerBoost = Math.sin(u * Math.PI);
        return {
            t: u,
            profile: 'd_trim',
            scaleX: (0.042 + 0.048 * centerBoost) * S,
            scaleY: (0.065 + 0.055 * centerBoost) * S
        };
    });
    const shoulderMantle = markNamedPart(makeMesh(
        'robe_shoulder_mantle',
        makeLoftSurface(mantlePathPts, mantleStations, { tubularSeg: 24, radialSeg: 10, normalHint: [0, 1, 0] }),
        matRobe
    ));
    collarClaspPivot.add(shoulderMantle);

    // Mantle lower gilded piping
    const mantleTrimPts = mantlePathPts.map((pt, idx) => {
        const u = idx / archSteps;
        const cb = Math.sin(u * Math.PI);
        return [pt[0] * 1.06, pt[1] - (0.036 + 0.035 * cb) * S, pt[2] + 0.022 * S * cb];
    });
    const mantleGoldTrim = makeMesh(
        'mantle_gold_trim',
        makeTaperedTube(mantleTrimPts, 0.011 * S, 24, 8),
        matGold
    );
    collarClaspPivot.add(mantleGoldTrim);

    // Sculpted Shoulder Epaulets (local -X = Left, +X = Right) + chunky rivets
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const epPatch = markNamedPart(makeMesh(
            `epaulet_${side}`,
            makeCurvedPatch(0.145 * S, 0.165 * S, 0.022 * S, 1.8, 0.9, { segX: 8, segY: 8, oval: 0.65 }),
            matLining
        ));
        epPatch.position.set(sgn * (L.collarHalfW * 0.96), 0.015 * S, 0.015 * S);
        epPatch.rotation.set(0.12, sgn * Math.PI * 0.46, -sgn * 0.36);
        collarClaspPivot.add(epPatch);

        const epRim = makeMesh(
            `epaulet_rim_${side}`,
            makeRoundedBox(0.032 * S, 0.135 * S, 0.026 * S, 0.008 * S, 2, 2.5),
            matGold
        );
        epRim.position.set(sgn * (L.collarHalfW * 1.03), -0.012 * S, 0.015 * S);
        epRim.rotation.z = -sgn * 0.34;
        collarClaspPivot.add(epRim);

        // 2 chunky brass studs per shoulder
        for (let rIdx = 0; rIdx < 2; rIdx++) {
            const stud = makeMesh(
                `shoulder_stud_${side}_${rIdx + 1}`,
                new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.012 * S, 8),
                matGold
            );
            stud.position.set(
                sgn * (L.collarHalfW * 0.86),
                0.028 * S - rIdx * 0.032 * S,
                0.042 * S - rIdx * 0.048 * S
            );
            stud.rotation.z = -sgn * 0.35;
            collarClaspPivot.add(stud);
        }
    }

    // Front Collar Clasp Strap & Ornate Medallion (-Z side, bridging shoulders across chest)
    const claspY = -0.042 * S;
    const claspZ = -L.frontSpanZ * 0.56;
    const claspStrap = markNamedPart(makeMesh(
        'front_clasp_strap',
        makeTaperedTube([
            [-L.collarHalfW * 0.66, claspY + 0.02 * S, claspZ + 0.05 * S],
            [-L.collarHalfW * 0.32, claspY - 0.01 * S, claspZ - 0.015 * S],
            [0, claspY - 0.018 * S, claspZ - 0.024 * S],
            [L.collarHalfW * 0.32, claspY - 0.01 * S, claspZ - 0.015 * S],
            [L.collarHalfW * 0.66, claspY + 0.02 * S, claspZ + 0.05 * S]
        ], 0.016 * S, 16, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] }),
        matLeather
    ));
    collarClaspPivot.add(claspStrap);

    const frontBroochFrame = makeMesh(
        'front_brooch_frame',
        makeLatheProfile([
            [0, -0.012 * S], [0.042 * S, -0.012 * S], [0.048 * S, 0.0],
            [0.038 * S, 0.014 * S], [0.022 * S, 0.016 * S], [0, 0.012 * S]
        ], 12),
        matGold
    );
    frontBroochFrame.position.set(0, claspY - 0.018 * S, claspZ - 0.026 * S);
    frontBroochFrame.rotation.x = -Math.PI * 0.5;
    collarClaspPivot.add(frontBroochFrame);

    const frontBroochGem = makeMesh(
        'front_brooch_gem',
        makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)),
        matGem,
        false
    );
    frontBroochGem.position.set(0, claspY - 0.018 * S, claspZ - 0.038 * S);
    frontBroochGem.scale.set(1.0, 1.25, 0.65);
    collarClaspPivot.add(frontBroochGem);

    // Back Shoulder Mounting Pad (solid bridge at z = 0..backClearZ)
    const backMountBridge = makeMesh(
        'robe_back_mount_bridge',
        makeRoundedBox(0.18 * S, 0.14 * S, L.backClearZ + 0.03 * S, 0.016 * S, 2, 2.4),
        matLeather
    );
    backMountBridge.position.set(0, -0.03 * S, L.backClearZ * 0.5);
    collarClaspPivot.add(backMountBridge);

    // 2. Rigid-Soft Decoupled Skinned Robe Cloak (cape_pivot -> capeOffset -> cape_1..3_bone)
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, -0.022 * S, L.backClearZ], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
    }));

    // Sink drapeSpread preview billow into makeOffsetGroup (negative X swings -Y cape outward toward +Z)
    const capeOffset = makeOffsetGroup(capePivot, 'cape_drape_offset', { rot: [-drapeSpread * 0.28, 0, 0] });

    const robeSheetGeo = makeSubdividedSheet(L.capeW, L.capeH, 0.014 * S, {
        segX: 12,
        segY: 16,
        topWidthRatio: 0.72,
        bottomWidthRatio: 1.34,
        curveZ: (0.055 + drapeSpread * 0.045) * S,
        slopeZ: (0.068 + drapeSpread * 0.04) * S,
        wrapCurvX: 0.88,
        pleatAmp: 0.017 * S,
        pleatCount: 5,
        centered: false
    });

    const capeRig = bindAutoSkinByAxis('mage_robe_drape', robeSheetGeo, matRobe, {
        boneCount: 3,
        bonePrefix: 'cape',
        axis: 'y',
        invert: true,
        pinRoot: true,
        parent: capeOffset,
        ignoreGroundAlign: true
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (let i = 0; i < capeRig.bones.length; i++) {
        registerJoint(capeRig.bones[i], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Back heraldic rune medallion mounted cleanly on upper cape bone (cape_1_bone)
    const backBadgePlate = makeMesh(
        'back_heraldry_plate',
        makeLatheProfile([
            [0, -0.008 * S], [0.115 * S, -0.008 * S], [0.122 * S, 0.0],
            [0.112 * S, 0.009 * S], [0, 0.009 * S]
        ], 16),
        matLining
    );
    backBadgePlate.position.set(0, -L.capeH * 0.28, 0.055 * S);
    backBadgePlate.rotation.x = Math.PI * 0.5 - 0.08;
    capeRig.bones[0].add(backBadgePlate);

    mountSurfaceDecal('decal_back_rune', backBadgePlate, decalBackRune, [0.205 * S, 0.205 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Bifurcated hem corners under cape_2_bone (local -X = Left, +X = Right) with gilded tassels
    const hemY = -L.capeH * 0.30;
    const hemHalfX = L.capeW * 0.52;
    const hemZ = 0.032 * S;
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const hemBone = makeBonePivot(`cape_hem_${side}_bone`, capeRig.bones[1], [sgn * hemHalfX, hemY, hemZ], {
            role: 'cloth_hem_corner',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-10, 45], z: [-25, 25] }
        });

        const tasselCap = makeMesh(
            `hem_tassel_cap_${side}`,
            makeLatheProfile([
                [0, 0.016 * S], [0.016 * S, 0.014 * S], [0.022 * S, 0.0],
                [0.018 * S, -0.022 * S], [0, -0.024 * S]
            ], 10),
            matGold
        );
        const tasselBody = makeMesh(
            `hem_tassel_body_${side}`,
            makeLatheProfile([
                [0, -0.016 * S], [0.017 * S, -0.020 * S], [0.024 * S, -0.068 * S],
                [0.019 * S, -0.082 * S], [0, -0.085 * S]
            ], 10),
            matLining
        );
        hemBone.add(tasselCap, tasselBody);
    }

    // 3. Conditional Arcane Stoles, Back Core Crystal & Asymmetric Scroll-Ribbon (structure knob)
    if (hasArcaneStoles) {
        // Spinning arcane energy core crystal on back mantle (+Z hero focal point)
        const coreBezel = makeMesh(
            'back_core_bezel',
            makeLatheProfile([
                [0, -0.010 * S], [0.052 * S, -0.010 * S], [0.058 * S, 0.004 * S],
                [0.044 * S, 0.018 * S], [0.026 * S, 0.014 * S], [0, 0.006 * S]
            ], 12),
            matGold
        );
        coreBezel.position.set(0, -0.022 * S, L.backClearZ + 0.095 * S);
        coreBezel.rotation.x = Math.PI * 0.5;
        collarClaspPivot.add(coreBezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [0, -0.022 * S, L.backClearZ + 0.112 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreGem = makeMesh('arcane_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matGem, false);
        coreGem.scale.set(0.85, 1.35, 0.65);
        corePivot.add(coreGem);

        // Twin Front Embroidered Stoles hanging down the front (-Z) shoulders
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const stoleX = sgn * (L.collarHalfW * 0.68);
            const stoleZ = -L.frontSpanZ * 0.62;
            const stoleGeo = makeTaperedTube([
                [stoleX, 0.005 * S, stoleZ + 0.05 * S],
                [stoleX * 0.94, -L.stoleLen * 0.28, stoleZ - 0.018 * S],
                [stoleX * 0.90, -L.stoleLen * 0.68, stoleZ - 0.024 * S],
                [stoleX * 0.92, -L.stoleLen, stoleZ - 0.012 * S]
            ], [0.048 * S, 0.052 * S, 0.058 * S, 0.064 * S], 14, 8, {
                profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, -1]
            });
            const stoleMesh = markNamedPart(makeMesh(`arcane_stole_${side}`, stoleGeo, matLining));
            collarClaspPivot.add(stoleMesh);

            const stoleTip = makeMesh(
                `stole_gold_tip_${side}`,
                makeRoundedBox(0.068 * S, 0.042 * S, 0.022 * S, 0.007 * S, 2, 2.5),
                matGold
            );
            stoleTip.position.set(stoleX * 0.92, -L.stoleLen - 0.012 * S, stoleZ - 0.012 * S);
            collarClaspPivot.add(stoleTip);
        }

        // Hero Asymmetry: Rolled Arcane Scroll + Skinned Ribbon on Anatomical Left (-X)
        const scrollGrp = makeOffsetGroup(collarClaspPivot, 'shoulder_scroll_offset', {
            pos: [-L.collarHalfW * 0.82, -0.055 * S, L.backClearZ + 0.065 * S],
            rot: [0.14, 0.28, -0.32 + (rand() - 0.5) * 0.06]
        });
        const scrollBody = markNamedPart(makeMesh(
            'arcane_scroll_l',
            makeLatheProfile([
                [0, -0.075 * S], [0.024 * S, -0.075 * S], [0.026 * S, 0.0],
                [0.024 * S, 0.075 * S], [0, 0.075 * S]
            ], 12),
            matParchment
        ));
        const scrollBand = makeMesh(
            'arcane_scroll_band_l',
            new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.022 * S, 10),
            matLeather
        );
        const scrollCapTop = makeMesh(
            'arcane_scroll_cap_top_l',
            makeLatheProfile([[0, 0.070 * S], [0.030 * S, 0.074 * S], [0.022 * S, 0.092 * S], [0, 0.096 * S]], 10),
            matGold
        );
        const scrollCapBot = makeMesh(
            'arcane_scroll_cap_bot_l',
            makeLatheProfile([[0, -0.096 * S], [0.022 * S, -0.092 * S], [0.030 * S, -0.074 * S], [0, -0.070 * S]], 10),
            matGold
        );
        scrollGrp.add(scrollBody, scrollBand, scrollCapTop, scrollCapBot);

        // Asymmetric Flowing Skinned Ribbon on Left (-X)
        const ribbonLPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [
            -L.collarHalfW * 0.78, -0.065 * S, L.backClearZ + 0.068 * S
        ], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 65], z: [-35, 35] }
        }));
        const ribbonRig = makeSkinnedTube('arcane_ribbon_l', [
            [0, 0, 0],
            [-0.038 * S, -0.16 * S, 0.045 * S],
            [-0.065 * S, -0.34 * S, 0.072 * S],
            [-0.048 * S, -0.52 * S, 0.095 * S]
        ], [0.022 * S, 0.020 * S, 0.017 * S, 0.011 * S], matGold, {
            boneCount: 3, bonePrefix: 'ribbon_l', parent: ribbonLPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.24, normalHint: [0, 0, 1], ignoreGroundAlign: true
        });
        ribbonRig.mesh.receiveShadow = false;
        for (const rb of ribbonRig.bones) {
            registerJoint(rb, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 65], z: [-35, 35] }
            });
        }
    }

    // 4. Mandatory Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_robe_collar',
        type: 'box',
        parentNode: collarClaspPivot,
        center: [0, 0.04 * S, 0.02 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.12 * S, 0.16 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_robe_drape',
        type: 'box',
        parentNode: capeRig.bones[1],
        center: [0, -L.capeH * 0.14, 0.04 * S],
        halfExtents: [L.capeW * 0.56, L.capeH * 0.44, 0.065 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}