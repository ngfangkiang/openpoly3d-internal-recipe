// Asset: brittle_gold_crown | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Host-Envelope-Aware Brittle Relic Crown

export const meta = {
    id: 'brittle_gold_crown',
    name: 'Brittle Gold Crown',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.26,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'brittle_fracture_crest', 'night_glow_veins'],
    sceneTags: ['crown', 'gold', 'brittle', 'relic', 'royal', 'headgear', 'wearable', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'aged_gilded',
            options: ['aged_gilded', 'tarnished_bronze', 'cursed_obsidian']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        gemCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasVelvetLiner: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aged Gilded Relic',
            values: { colorway: 'aged_gilded', fitClearance: 1.05, gemCount: 5, hasVelvetLiner: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tarnished Band',
            values: { colorway: 'tarnished_bronze', fitClearance: 0.95, gemCount: 3, hasVelvetLiner: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sovereign Crown',
            values: { colorway: 'aged_gilded', fitClearance: 1.15, gemCount: 7, hasVelvetLiner: true, openAmount: 0.3, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Cursed Night Fissure',
            values: { colorway: 'cursed_obsidian', fitClearance: 1.05, gemCount: 5, hasVelvetLiner: false, openAmount: 0.6, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Shattered Bronze Circlet',
            values: { colorway: 'tarnished_bronze', fitClearance: 1.1, gemCount: 7, hasVelvetLiner: false, openAmount: 0.9, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['fractured_gold_scepter', 'royal_signet_ring', 'tarnished_king_cape', 'ancient_relic_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_gilded', 'tarnished_bronze', 'cursed_obsidian'], 'aged_gilded');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const gemCount = clampInt(options.gemCount, 3, 7, 5);
    const hasVelvetLiner = options.hasVelvetLiner !== undefined ? Boolean(options.hasVelvetLiner) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, gemCount, hasVelvetLiner, openAmount, nightMode, scale: S });

    const PALETTES = {
        aged_gilded: {
            gold: '#D4A24C',
            tarnish: '#8A632C',
            brass: '#ECC670',
            velvet: '#8B2232',
            gem: '#C93B4B',
            core: '#FF9E2C'
        },
        tarnished_bronze: {
            gold: '#B5834A',
            tarnish: '#6B4C2A',
            brass: '#D4A24C',
            velvet: '#4B2848',
            gem: '#3B8C5A',
            core: '#FFB74D'
        },
        cursed_obsidian: {
            gold: '#5A5266',
            tarnish: '#363040',
            brass: '#B8A27A',
            velvet: '#2A2238',
            gem: '#FF3B6B',
            core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_gilded;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const baseInnerRx = Math.max(0.145, clr.innerRx || 0.155);
    const baseInnerRz = Math.max(0.152, clr.innerRz || 0.162);
    const crownClearY = Math.max(0.058, clr.crownClearY || 0.062);

    const bandThick = 0.024 * S;
    const rInnerX = baseInnerRx * S;
    const rInnerZ = baseInnerRz * S;
    const rOuterX = rInnerX + bandThick;
    const rOuterZ = rInnerZ + bandThick;
    const bandH = 0.088 * S;
    const bandBotY = 0.004 * S;
    const bandTopY = bandBotY + bandH;
    const bandMidY = bandBotY + bandH * 0.5;
    const spireBaseY = bandTopY - 0.014 * S;
    const spireH = 0.118 * S;
    const heroSpireH = 0.152 * S;
    const aspectZ = rInnerZ / rInnerX;
    const brokenSpireAz = (Math.PI * 2 * 1) / 7;
    const rMidX = rInnerX + bandThick * 0.55;
    const rMidZ = rInnerZ + bandThick * 0.55;
    const shardPivotX = Math.sin(brokenSpireAz) * rMidX;
    const shardPivotZ = Math.cos(brokenSpireAz) * rMidZ;
    const shardPivotY = spireBaseY + spireH * 0.44;

    const L = strictLayout({
        S,
        rInnerX,
        rInnerZ,
        rOuterX,
        rOuterZ,
        rMidX,
        rMidZ,
        aspectZ,
        bandThick,
        bandH,
        bandBotY,
        bandTopY,
        bandMidY,
        crownClearY: crownClearY * S,
        spireBaseY,
        spireH,
        heroSpireH,
        brokenSpireAz,
        shardPivotX,
        shardPivotY,
        shardPivotZ,
        rCore: 0.024 * S,
        coreY: bandTopY + 0.052 * S,
        coreZ: rOuterZ + 0.008 * S,
        rGem: 0.015 * S,
        rBezel: 0.021 * S,
        rFinial: 0.012 * S,
        rRivet: 0.0065 * S
    });

    const matGold = makeMat('mat_gold_primary', 'primary_surface', {
        color: pal.gold,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: 'subtle',
        microKind: 'metal',
        aoMode: 'warm'
    });
    const matTarnish = makeMat('mat_gold_tarnish', 'secondary_trim', {
        color: pal.tarnish,
        roughness: 0.54,
        metalness: 0.44,
        hdrMetalness: 0.78,
        weathering: 'subtle',
        microKind: 'metal',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_rivet_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_velvet_liner', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_gem_stone', 'glass_clear', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.18,
        hdrClearcoat: 0.9
    });
    const matCrackCore = makeMat('mat_crack_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B2814';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ECC670';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.04);
        ctx.lineTo(cx, cy + r * 0.56);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.04);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#1E140B';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.55, cy - r * 0.35);
        ctx.lineTo(cx - r * 0.12, cy - r * 0.05);
        ctx.lineTo(cx + r * 0.15, cy + r * 0.12);
        ctx.lineTo(cx + r * 0.52, cy + r * 0.42);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.35, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_gilded;
        if (matByName.mat_gold_primary) matByName.mat_gold_primary.color.set(p.gold);
        if (matByName.mat_gold_tarnish) matByName.mat_gold_tarnish.color.set(p.tarnish);
        if (matByName.mat_rivet_brass) matByName.mat_rivet_brass.color.set(p.brass);
        if (matByName.mat_velvet_liner) matByName.mat_velvet_liner.color.set(p.velvet);
        if (matByName.mat_gem_stone) matByName.mat_gem_stone.color.set(p.gem);
        if (matByName.mat_crack_core) {
            matByName.mat_crack_core.color.set(p.core);
            setDayEmissive(matByName.mat_crack_core, p.core, 0.22);
            setNightEmissive(matByName.mat_crack_core, p.core, 1.35);
        }
    });

    // 1. Primary Circlet Band (Closed watertight hollow elliptical ring via makeLatheProfile)
    const bandProfile = [
        [L.rInnerX, L.bandBotY + 0.004 * S],
        [L.rInnerX + 0.004 * S, L.bandBotY],
        [L.rOuterX - 0.003 * S, L.bandBotY],
        [L.rOuterX + 0.005 * S, L.bandBotY + 0.010 * S],
        [L.rOuterX + 0.005 * S, L.bandBotY + 0.019 * S],
        [L.rOuterX - 0.004 * S, L.bandBotY + 0.024 * S],
        [L.rOuterX - 0.004 * S, L.bandTopY - 0.022 * S],
        [L.rOuterX + 0.006 * S, L.bandTopY - 0.015 * S],
        [L.rOuterX + 0.007 * S, L.bandTopY - 0.004 * S],
        [L.rOuterX - 0.003 * S, L.bandTopY],
        [L.rInnerX + 0.004 * S, L.bandTopY],
        [L.rInnerX, L.bandTopY - 0.005 * S],
        [L.rInnerX, L.bandBotY + 0.004 * S]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandProfile, lodSeg(36, 20), [1, 1, L.aspectZ], 34), 0.14);
    const bandMesh = markNamedPart(makeMesh('crown_band_main', bandGeo, matGold));
    animGroup.add(bandMesh);

    // Upper & lower beaded filigree wire rings (stepped proud of band outer face)
    const wireSeg = lodSeg(36, 20);
    const makeEllipticalRing = (yPos, rAdd) => {
        const pts = [];
        for (let i = 0; i < wireSeg; i++) {
            const a = (i / wireSeg) * Math.PI * 2;
            pts.push([Math.sin(a) * (L.rOuterX + rAdd), yPos, Math.cos(a) * (L.rOuterZ + rAdd)]);
        }
        return makeTaperedTube(pts, 0.0052 * S, wireSeg, 8, { closed: true });
    };
    const lowerWire = makeMesh('crown_rim_lower_wire', makeEllipticalRing(L.bandBotY + 0.014 * S, 0.006 * S), matBrass);
    const upperWire = makeMesh('crown_rim_upper_wire', makeEllipticalRing(L.bandTopY - 0.010 * S, 0.007 * S), matBrass);
    animGroup.add(lowerWire, upperWire);

    // 2. Sculpted Royal Spires (7 points: 0 = tall hero front, 1 = brittle cracked/snapped spire, 2..6 = flanking spires)
    const spireShapeIntact = (h, w) => [
        [-w * 0.50, 0],
        [w * 0.50, 0],
        [w * 0.36, h * 0.34],
        [w * 0.56, h * 0.56],
        [w * 0.24, h * 0.68],
        [0, h],
        [-w * 0.24, h * 0.68],
        [-w * 0.56, h * 0.56],
        [-w * 0.36, h * 0.34]
    ];
    const spireShapeStump = (h, w) => [
        [-w * 0.50, 0],
        [w * 0.50, 0],
        [w * 0.38, h * 0.34],
        [w * 0.14, h * 0.44],
        [-w * 0.08, h * 0.36],
        [-w * 0.34, h * 0.48],
        [-w * 0.42, h * 0.28]
    ];
    const spireShapeShard = (h, w) => [
        [-w * 0.32, 0.004 * S],
        [-w * 0.08, -0.006 * S],
        [w * 0.14, 0.003 * S],
        [w * 0.46, h * 0.14],
        [w * 0.22, h * 0.28],
        [0, h * 0.56],
        [-w * 0.22, h * 0.28],
        [-w * 0.48, h * 0.16]
    ];

    const spireThick = 0.020 * S;
    const spireBevel = 0.0045 * S;

    for (let i = 0; i < 7; i++) {
        const az = (i / 7) * Math.PI * 2;
        const isHero = i === 0;
        const isBroken = i === 1;
        const sH = isHero ? L.heroSpireH : L.spireH * (i === 6 ? 1.04 : 0.96);
        const sW = isHero ? 0.092 * S : 0.072 * S;
        const px = Math.sin(az) * L.rMidX;
        const pz = Math.cos(az) * L.rMidZ;

        if (isBroken) {
            const stumpGeo = bakeConvexEdgeHighlight(
                makeFaceted(makeBeveledExtrude(spireShapeStump(sH, sW), spireThick, spireBevel * 0.7, { axis: 'z', bevelSegments: 2 })),
                0.18
            );
            const stumpMesh = markNamedPart(makeMesh('crown_spire_stump', stumpGeo, matTarnish));
            stumpMesh.position.set(px, L.spireBaseY, pz);
            stumpMesh.rotation.set(0, az, 0);
            animGroup.add(stumpMesh);

            const shardPivot = markNamedPart(mountPivotAtLocal('shard_hinge_pivot', animGroup, [L.shardPivotX, L.shardPivotY, L.shardPivotZ], {
                role: 'fracture_shard',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-25, 25], z: [-35, 15] }
            }));
            const shardOffset = makeOffsetGroup(shardPivot, 'shard_hinge_offset', {
                rot: [openAmount * 0.24, az, -openAmount * 0.34],
                pos: [Math.sin(az) * openAmount * 0.008 * S, openAmount * 0.010 * S, Math.cos(az) * openAmount * 0.008 * S]
            });
            const shardGeo = bakeConvexEdgeHighlight(
                makeFaceted(makeBeveledExtrude(spireShapeShard(sH, sW), spireThick * 0.94, spireBevel * 0.6, { axis: 'z', bevelSegments: 2 })),
                0.20
            );
            const shardMesh = markNamedPart(makeMesh('crown_spire_shard', shardGeo, matGold));
            shardOffset.add(shardMesh);
            continue;
        }

        const spGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(spireShapeIntact(sH, sW), spireThick, spireBevel, { axis: 'z', bevelSegments: 2 }),
            0.16
        );
        const spMesh = makeMesh(`crown_spire_${i}`, spGeo, matGold);
        spMesh.position.set(px, L.spireBaseY, pz);
        spMesh.rotation.set(0, az, (rand() - 0.5) * 0.045);
        if (isHero) markNamedPart(spMesh);
        animGroup.add(spMesh);

        // Chunky finial pearl crowning intact spires
        const finGeo = makeSmoothBlob(L.rFinial * (isHero ? 1.25 : 1.0), { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.18, seed: 20 + i });
        const finMesh = makeMesh(`crown_finial_${i}`, finGeo, matBrass);
        finMesh.position.set(px, L.spireBaseY + sH + L.rFinial * 0.45, pz);
        animGroup.add(finMesh);
    }

    // 3. Front Sovereign Crest Plate + Circular Heraldic Decal + Energy Core Crystal
    const crestPlateGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.010 * S, 2, 2.4),
        0.15
    );
    const crestPlate = markNamedPart(makeMesh('crown_front_crest_plate', crestPlateGeo, matTarnish));
    crestPlate.position.set(0, L.bandMidY, L.rOuterZ + 0.004 * S);
    animGroup.add(crestPlate);
    mountSurfaceDecal('crown_crest_decal', crestPlate, matCrestDecal, [0.052 * S, 0.052 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-360, 360], z: [-15, 15] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004, bobHz: 1.2 }
    }));
    const coreBezel = makeMesh('crown_core_bezel', makeLatheProfile([
        [0, -0.016 * S],
        [L.rCore * 1.15, -0.014 * S],
        [L.rCore * 1.22, 0],
        [L.rCore * 0.92, 0.010 * S],
        [0, 0.008 * S]
    ], 12), matBrass);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0, -0.010 * S);
    const coreGem = markNamedPart(makeMesh('crown_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCrackCore, false));
    coreGem.scale.set(0.86, 1.32, 0.72);
    corePivot.add(coreBezel, coreGem);

    // 4. Bezel-Set Faceted Gems around the Band (driven by gemCount: 3, 5, or 7)
    const bezelProfile = [
        [0, -0.008 * S],
        [L.rBezel, -0.008 * S],
        [L.rBezel * 1.06, 0.004 * S],
        [L.rBezel * 0.84, 0.012 * S],
        [0, 0.010 * S]
    ];
    for (let g = 0; g < gemCount; g++) {
        // Place gems evenly avoiding azimuth 0 (occupied by crest plate)
        const frac = (g + 0.5) / gemCount;
        const az = frac * Math.PI * 2;
        const gx = Math.sin(az) * (L.rOuterX + 0.002 * S);
        const gz = Math.cos(az) * (L.rOuterZ + 0.002 * S);

        const bezelMesh = makeMesh(`crown_gem_bezel_${g}`, makeLatheProfile(bezelProfile, 8), matBrass);
        bezelMesh.position.set(gx, L.bandMidY, gz);
        bezelMesh.rotation.set(Math.PI * 0.5, 0, -az);
        animGroup.add(bezelMesh);

        const gemMesh = makeMesh(`crown_gem_${g}`, makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem);
        gemMesh.position.set(Math.sin(az) * (L.rOuterX + 0.012 * S), L.bandMidY, Math.cos(az) * (L.rOuterZ + 0.012 * S));
        gemMesh.rotation.set(0, az, 0);
        gemMesh.scale.set(0.88, 1.15, 0.62);
        animGroup.add(gemMesh);
    }

    // 5. Brittle Fracture Veins (localized hairline glow in nightMode, <= 10% accent area)
    const crackPaths = [
        // Front-right fissure rising into the snapped spire
        [
            [Math.sin(L.brokenSpireAz - 0.14) * (L.rOuterX + 0.002 * S), L.bandBotY + 0.018 * S, Math.cos(L.brokenSpireAz - 0.14) * (L.rOuterZ + 0.002 * S)],
            [Math.sin(L.brokenSpireAz - 0.05) * (L.rOuterX + 0.003 * S), L.bandMidY, Math.cos(L.brokenSpireAz - 0.05) * (L.rOuterZ + 0.003 * S)],
            [Math.sin(L.brokenSpireAz + 0.03) * (L.rOuterX + 0.003 * S), L.bandTopY - 0.008 * S, Math.cos(L.brokenSpireAz + 0.03) * (L.rOuterZ + 0.003 * S)],
            [L.shardPivotX, L.shardPivotY - 0.006 * S, L.shardPivotZ]
        ],
        // Left-side hairline crack
        [
            [Math.sin(-1.15) * (L.rOuterX + 0.002 * S), L.bandTopY - 0.006 * S, Math.cos(-1.15) * (L.rOuterZ + 0.002 * S)],
            [Math.sin(-1.05) * (L.rOuterX + 0.003 * S), L.bandMidY + 0.008 * S, Math.cos(-1.05) * (L.rOuterZ + 0.003 * S)],
            [Math.sin(-1.12) * (L.rOuterX + 0.002 * S), L.bandBotY + 0.022 * S, Math.cos(-1.12) * (L.rOuterZ + 0.002 * S)]
        ],
        // Rear fissure under the soldered repair plate
        [
            [Math.sin(Math.PI + 0.12) * (L.rOuterX + 0.002 * S), L.bandTopY - 0.008 * S, Math.cos(Math.PI + 0.12) * (L.rOuterZ + 0.002 * S)],
            [Math.sin(Math.PI + 0.02) * (L.rOuterX + 0.003 * S), L.bandMidY, Math.cos(Math.PI + 0.02) * (L.rOuterZ + 0.003 * S)],
            [Math.sin(Math.PI - 0.08) * (L.rOuterX + 0.002 * S), L.bandBotY + 0.016 * S, Math.cos(Math.PI - 0.08) * (L.rOuterZ + 0.002 * S)]
        ]
    ];
    for (let c = 0; c < crackPaths.length; c++) {
        const veinGeo = makeTaperedTube(crackPaths[c], [0.0028 * S, 0.0042 * S, 0.0030 * S], 10, 6);
        const veinMesh = makeMesh(`crown_crack_vein_${c + 1}`, veinGeo, matCrackCore, false);
        animGroup.add(veinMesh);
    }

    // 6. Back-3/4 Polish: Soldered Repair Clasp Plate & Chunky Rivets spanning rear fracture
    const repairPlate = markNamedPart(makeMesh(
        'crown_back_repair_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.3), 0.14),
        matTarnish
    ));
    repairPlate.position.set(0, L.bandMidY, -(L.rOuterZ + 0.006 * S));
    animGroup.add(repairPlate);

    for (const [idx, sx] of [-1, 1].entries()) {
        const rivetMesh = makeMesh(`crown_back_rivet_${idx + 1}`, makeSmoothBlob(L.rRivet, { wSeg: 8, hSeg: 6, amp: 0.03, seed: 40 + idx }), matBrass);
        rivetMesh.position.set(sx * 0.024 * S, L.bandMidY, -(L.rOuterZ + 0.014 * S));
        animGroup.add(rivetMesh);
    }

    // 7. Optional Velvet Inner Cushion Liner & Top-Down Polish (strictly above skull crownClearY)
    if (hasVelvetLiner) {
        const linerBaseY = Math.max(L.crownClearY, L.bandTopY - 0.020 * S);
        const linerH = 0.082 * S;
        const linerProfile = [
            [0, linerBaseY],
            [L.rInnerX * 0.96, linerBaseY],
            [L.rInnerX * 1.02, linerBaseY + linerH * 0.34],
            [L.rInnerX * 0.84, linerBaseY + linerH * 0.72],
            [L.rInnerX * 0.42, linerBaseY + linerH * 0.96],
            [0, linerBaseY + linerH]
        ];
        const linerGeo = makeLatheProfile(linerProfile, lodSeg(24, 16), [1, 1, L.aspectZ], 28);
        const linerMesh = markNamedPart(makeMesh('crown_velvet_liner', linerGeo, matVelvet));
        animGroup.add(linerMesh);

        // Crossed gold cord arches + top orb finial for top-down silhouette
        const cordPtsX = [
            [-L.rInnerX * 0.92, linerBaseY + 0.006 * S, 0],
            [-L.rInnerX * 0.56, linerBaseY + linerH * 0.88, 0],
            [0, linerBaseY + linerH + 0.006 * S, 0],
            [L.rInnerX * 0.56, linerBaseY + linerH * 0.88, 0],
            [L.rInnerX * 0.92, linerBaseY + 0.006 * S, 0]
        ];
        const cordPtsZ = [
            [0, linerBaseY + 0.006 * S, -L.rInnerZ * 0.92],
            [0, linerBaseY + linerH * 0.88, -L.rInnerZ * 0.56],
            [0, linerBaseY + linerH + 0.006 * S, 0],
            [0, linerBaseY + linerH * 0.88, L.rInnerZ * 0.56],
            [0, linerBaseY + 0.006 * S, L.rInnerZ * 0.92]
        ];
        animGroup.add(
            makeMesh('crown_velvet_cord_x', makeTaperedTube(cordPtsX, 0.006 * S, 16, 6), matBrass),
            makeMesh('crown_velvet_cord_z', makeTaperedTube(cordPtsZ, 0.006 * S, 16, 6), matBrass)
        );
        const topOrb = makeMesh('crown_top_orb', makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.02, seed: 99 }), matBrass);
        topOrb.position.set(0, linerBaseY + linerH + 0.016 * S, 0);
        animGroup.add(topOrb);
    }

    // 8. Standard Socket & Analytical Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addCollider({
        name: 'col_crown_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandBotY + (L.bandH + L.heroSpireH) * 0.5, 0],
        halfExtents: [L.rOuterX + 0.018 * S, (L.bandH + L.heroSpireH) * 0.52, L.rOuterZ + 0.018 * S],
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