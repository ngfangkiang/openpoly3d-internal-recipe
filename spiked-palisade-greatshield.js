// Asset: spiked_palisade_greatshield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | RigClass: handheld_showcase | AlignMode: locked

export const meta = {
    id: 'spiked_palisade_greatshield',
    name: 'Spiked Palisade Greatshield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'greatshield', 'palisade', 'defense', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.98, min: 0.85, max: 1.15, step: 0.05 },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.52, max: 0.72, step: 0.05 },
        spikeTier: { type: 'select', group: 'structure', default: 'triple', options: ['none', 'single', 'triple'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Palisade Greatshield', values: { rarity: 'legendary', accentColor: '', shieldHeight: 0.98, shieldWidth: 0.62, spikeTier: 'triple', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dwarf Ironwood Buckler', values: { rarity: 'rare', accentColor: '', shieldHeight: 0.85, shieldWidth: 0.52, spikeTier: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Bulwark Aegis', values: { rarity: 'legendary', accentColor: '', shieldHeight: 1.15, shieldWidth: 0.72, spikeTier: 'triple', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arcane Bastion', values: { rarity: 'epic', accentColor: '#00E5FF', shieldHeight: 0.98, shieldWidth: 0.62, spikeTier: 'single', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Runic Fortress Shield', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldHeight: 1.05, shieldWidth: 0.68, spikeTier: 'triple', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_ranger', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldHeight = clamp(options.shieldHeight, 0.85, 1.15, 0.98);
    const shieldWidth = clamp(options.shieldWidth, 0.52, 0.72, 0.62);
    const spikeTier = pick(options.spikeTier, ['none', 'single', 'triple'], 'triple');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldHeight, shieldWidth, spikeTier, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { wood: '#6E4726', iron: '#525964', brass: '#7A828E', gem: '#435B7C', glow: '#2F81F7' },
        epic: { wood: '#4A3222', iron: '#3A414A', brass: '#9C6B3F', gem: '#684594', glow: '#A371F7' },
        legendary: { wood: '#5A3A22', iron: '#2E333B', brass: '#D4A24C', gem: '#2C313A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        shH: shieldHeight * S,
        shW: shieldWidth * S,
        shThick: 0.048 * S,
        plankW: (shieldWidth / 5.0) * S,
        spH: 0.12 * S,
        spR: 0.024 * S,
        gripLen: 0.18 * S,
        gripR: 0.022 * S,
        strapLen: 0.16 * S,
        strapW: 0.038 * S
    });

    const matWood = makeMat('mat_shd_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matIron = makeMat('mat_shd_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_shd_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matStrap = makeMat('mat_shd_strap', 'secondary_trim', { color: '#3A281E', roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.3,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_wood) matByName.mat_shd_wood.color.set(p.wood);
        if (matByName.mat_shd_iron) matByName.mat_shd_iron.color.set(p.iron);
        if (matByName.mat_shd_brass) matByName.mat_shd_brass.color.set(p.brass);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.3);
            setNightEmissive(matByName.mat_shd_gem, g, 1.5);
        }
    });

    const shieldBody = markNamedPart(K.makeGroup('shield_body'));
    animGroup.add(shieldBody);

    const faceZ = L.shThick * 0.5;
    const halfH = L.shH * 0.5;
    const halfW = L.shW * 0.5;

    for (let i = -2; i <= 2; i++) {
        const xOffset = i * L.plankW;
        const plankH = L.shH * (1.0 - Math.abs(i) * 0.07);
        const plankWLocal = L.plankW - 0.004 * S;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankWLocal, plankH, L.shThick, 0.008 * S, 2, 2.5));
        const plankMesh = makeMesh(`plank_${i + 2}`, plankGeo, matWood);
        plankMesh.position.set(xOffset, 0, 0);
        shieldBody.add(plankMesh);
        plankGeo.dispose();
    }

    const rimPoints = [
        [-halfW, -halfH],
        [halfW, -halfH],
        [halfW * 0.95, halfH * 0.6],
        [halfW * 0.72, halfH],
        [-halfW * 0.72, halfH],
        [-halfW * 0.95, halfH * 0.6]
    ];
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPoints, 0.022 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
    }));
    const rimMesh = makeMesh('shield_rim_frame', rimGeo, matIron);
    rimMesh.position.set(0, 0, faceZ + 0.011 * S);
    shieldBody.add(rimMesh);
    rimGeo.dispose();

    const horizBandPoints = [
        [-halfW * 0.98, -0.04 * S],
        [halfW * 0.98, -0.04 * S],
        [halfW * 0.98, 0.04 * S],
        [-halfW * 0.98, 0.04 * S]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(horizBandPoints, 0.012 * S, 0.006 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const horizBand = makeMesh('iron_reinforcement_band', bandGeo, matIron);
    horizBand.position.set(0, 0, faceZ + 0.006 * S);
    shieldBody.add(horizBand);
    bandGeo.dispose();

    const domeR = 0.012 * S;
    const rivetGeo = new THREE.SphereGeometry(domeR, 8, 6);
    const rivetOffsetZ = faceZ + 0.01 * S;
    for (let i = -2; i <= 2; i++) {
        const rx = i * L.plankW;
        if (rx !== 0) {
            for (const ry of [-halfH * 0.45, halfH * 0.45]) {
                const riv = makeMesh(`rivet_${i}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                riv.position.set(rx, ry, rivetOffsetZ);
                shieldBody.add(riv);
            }
        }
    }
    rivetGeo.dispose();

    const bossBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.035 * S, 0.018 * S, 2, 2.5));
    const bossBase = makeMesh('shield_boss_base', bossBaseGeo, matBrass);
    bossBase.position.set(0, 0, faceZ + 0.0165 * S);
    shieldBody.add(bossBase);
    bossBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shieldBody, [0, 0, faceZ + 0.038 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.5 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.045 * S, 0)));
    const coreGem = makeMesh('shield_core_gem', gemGeo, matGem, false);
    corePivot.add(coreGem);
    gemGeo.dispose();

    if (spikeTier !== 'none') {
        const spikeGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, 0, 0], [0, 0, L.spH]
        ], [L.spR, 0.004 * S], 5, 8, { profile: 'round' }));

        if (spikeTier === 'single' || spikeTier === 'triple') {
            const centerSpike = makeMesh('spike_center', spikeGeo, matIron);
            centerSpike.position.set(0, 0, faceZ + 0.035 * S);
            shieldBody.add(centerSpike);
        }
        if (spikeTier === 'triple') {
            const sideY = halfH * 0.55;
            for (const sy of [-sideY, sideY]) {
                const sideSpike = makeMesh(`spike_${sy > 0 ? 'top' : 'bot'}`, spikeGeo, matIron);
                sideSpike.position.set(0, sy, faceZ + 0.012 * S);
                shieldBody.add(sideSpike);
            }
        }
    }

    const heraldryMat = makeCanvasDecal('mat_shd_heraldry', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.lineWidth = 6;
        ctx2d.strokeStyle = pal.brass;
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.40 });

    const decalSize = 0.14 * S;
    for (const sy of [-halfH * 0.5, halfH * 0.5]) {
        mountSurfaceDecal(`shield_decal_${sy > 0 ? 't' : 'b'}`, rimMesh, heraldryMat, [decalSize, decalSize], {
            face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [0, sy], parent: shieldBody
        });
    }

    const handleBackZ = -faceZ - 0.012 * S;

    const gripGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [0, -L.gripLen * 0.5, 0], [0, L.gripLen * 0.5, 0]
    ], L.gripR, 4, 8, { profile: 'round' }));
    const mainGrip = makeMesh('shield_handle_grip', gripGeo, matStrap);
    mainGrip.position.set(0, 0, handleBackZ);
    shieldBody.add(mainGrip);
    gripGeo.dispose();

    const mountPointsLeft = [
        [0, -L.gripLen * 0.5, 0],
        [0, -L.gripLen * 0.5, 0.05 * S],
        [0, -L.gripLen * 0.5, faceZ + 0.012 * S]
    ];
    const mountPointsRight = [
        [0, L.gripLen * 0.5, 0],
        [0, L.gripLen * 0.5, 0.05 * S],
        [0, L.gripLen * 0.5, faceZ + 0.012 * S]
    ];
    const leftArmGeo = makeTaperedTube(mountPointsLeft, 0.016 * S, 4, 8);
    const rightArmGeo = makeTaperedTube(mountPointsRight, 0.016 * S, 4, 8);
    const leftArm = makeMesh('handle_mount_left', leftArmGeo, matIron);
    const rightArm = makeMesh('handle_mount_right', rightArmGeo, matIron);
    leftArm.position.set(0, 0, handleBackZ);
    rightArm.position.set(0, 0, handleBackZ);
    shieldBody.add(leftArm);
    shieldBody.add(rightArm);
    leftArmGeo.dispose();
    rightArmGeo.dispose();

    const strapPoints = [
        [-halfW * 0.45, 0.12 * S, handleBackZ],
        [-halfW * 0.45, 0.12 * S + L.strapLen, handleBackZ]
    ];
    const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapPoints, L.strapW * 0.5, 4, 8, { profile: 'strap', aspect: 0.15 }));
    const strapMesh = makeMesh('arm_leather_strap', strapGeo, matStrap);
    shieldBody.add(strapMesh);
    strapGeo.dispose();

    const bucklePoints = [
        [-halfW * 0.45, 0.12 * S + L.strapLen * 0.15, handleBackZ],
        [-halfW * 0.45, 0.12 * S + L.strapLen * 0.15, faceZ + 0.01 * S]
    ];
    const buckleGeo = makeTaperedTube(bucklePoints, 0.012 * S, 4, 8);
    const strapBuckle = makeMesh('arm_strap_buckle', buckleGeo, matBrass);
    shieldBody.add(strapBuckle);
    buckleGeo.dispose();

    addSocket('grip', animGroup, [0, 0, handleBackZ], [0, 0, 0], { provides: 'shield' });
    addSocket('grip_offhand', animGroup, [0, 0.12 * S, handleBackZ], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, halfH, faceZ + 0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}