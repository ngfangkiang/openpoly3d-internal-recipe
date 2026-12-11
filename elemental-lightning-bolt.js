// Asset: elemental_lightning_bolt | Pack: vfx_mesh_pack | OpenPoly3D V1.0 Recipe
// Archetype: vfx_signifier | Rig: rotary_mechanism | Zero-Flicker MASK + Single-Halo Volumetric Hybrid
// Features: Branched 3D Lightning Column, Scorched Crater Backing, Electric Flipbook Arcs, Toggleable Storm Anvil Crown

export const meta = {
    id: 'elemental_lightning_bolt',
    name: 'Elemental Lightning Bolt',
    pack: 'vfx_mesh_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_vfx', 'rotary_rune', 'night_beacon'],
    sceneTags: ['vfx', 'lightning', 'bolt', 'elemental', 'storm', 'electric', 'combat', 'magic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cyan', options: ['storm_cyan', 'solar_amber', 'void_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boltHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.5, max: 2.5, step: 0.25 },
        branchCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasStormCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tempest Strike', values: { colorway: 'storm_cyan', accentColor: '', boltHeight: 2.1, branchCount: 4, hasStormCrown: true, nightMode: false } },
        compact_min: { label: 'Compact Arc Jolt', values: { colorway: 'solar_amber', accentColor: '', boltHeight: 1.5, branchCount: 2, hasStormCrown: false, nightMode: false } },
        grand_max: { label: 'Void Thunderhead', values: { colorway: 'void_violet', accentColor: '', boltHeight: 2.5, branchCount: 6, hasStormCrown: true, nightMode: false } },
        night_or_state: { label: 'Night Overcharge', values: { colorway: 'storm_cyan', accentColor: '#00E5FF', boltHeight: 2.25, branchCount: 4, hasStormCrown: true, nightMode: true } },
        alt_silhouette: { label: 'Solar Fork Discharge', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', boltHeight: 1.75, branchCount: 6, hasStormCrown: false, nightMode: false } }
    },
    relatedAssets: ['elemental_fire_pillar', 'elemental_ice_nova', 'storm_cloud_beacon', 'arcane_chain_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeVfxAlphaGradient, makeVfxFlipbookTexture, makeVolumetricShellPair,
        makeLightningBoltGeo, makeShockwaveRingGeo, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cyan', 'solar_amber', 'void_violet'], 'storm_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boltHeight = clamp(options.boltHeight, 1.5, 2.5, 2.1);
    const branchCount = clampInt(options.branchCount, 2, 6, 4);
    const hasStormCrown = options.hasStormCrown !== undefined ? Boolean(options.hasStormCrown) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, boltHeight, branchCount, hasStormCrown, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        storm_cyan: {
            ramp: ['#FFFFFF', '#99F6FF', '#0088FF', '#121B4D'],
            glow: '#00E5FF',
            stone: '#343D4B',
            cloud: '#3B4659',
            bezel: '#2A313D'
        },
        solar_amber: {
            ramp: ['#FFFFFF', '#FFF3A8', '#FF9E2C', '#5E2306'],
            glow: '#FF9E2C',
            stone: '#473D35',
            cloud: '#54483E',
            bezel: '#3A312B'
        },
        void_violet: {
            ramp: ['#FFFFFF', '#E5B8FF', '#8A2BE2', '#1F0A3D'],
            glow: '#C25BFF',
            stone: '#362D42',
            cloud: '#3E334E',
            bezel: '#292135'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hScale = boltHeight / 2.1;
    const L = strictLayout({
        hScale,
        boltH: boltHeight,
        rOuter: 0.88 * Math.min(1.18, Math.max(0.82, hScale)),
        rInner: 0.48 * Math.min(1.18, Math.max(0.82, hScale)),
        coreY: 0.34 * hScale,
        boltTopY: boltHeight - (hasStormCrown ? 0.24 * hScale : 0.04 * hScale),
        crownY: boltHeight - 0.18 * hScale,
        rMainBolt: 0.068 * hScale,
        rSheathBolt: 0.115 * hScale,
        rForkBolt: 0.032 * hScale,
        rCoreOrb: 0.19 * hScale
    });

    const texRune = makeVfxAlphaGradient('rune_ring', { size: 128, steps: 4, colorRamp: pal.ramp });
    const texShock = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texBolt = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const texElectricFlip = makeVfxFlipbookTexture('electric_arc', { cols: 4, rows: 4, cellSize: 64, steps: 4, colorRamp: pal.ramp });

    const matBacking = makeMat('mat_vfx_backing', 'stone_mineral', {
        color: '#171C24', roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matBezel = makeMat('mat_vfx_bezel', 'metal_hardware', {
        color: pal.bezel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.84
    });
    const matStone = makeMat('mat_vfx_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.06, microTexture: true, microKind: 'stone'
    });
    const matCloud = makeMat('mat_vfx_cloud', 'primary_surface', {
        color: pal.cloud, roughness: 0.76, metalness: 0.02, aoMode: 'cool', aoBottom: 0.52, aoTop: 1.05
    });
    const matRuneMask = makeMat('mat_vfx_rune_mask', 'emissive_core', {
        color: '#FFFFFF', map: texRune, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.82,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.82, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matShockMask = makeMat('mat_vfx_shock_mask', 'emissive_core', {
        color: '#FFFFFF', map: texShock, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.78,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.78, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matBoltMask = makeMat('mat_vfx_bolt_mask', 'emissive_core', {
        color: '#FFFFFF', map: texBolt, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.88,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.88, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matArcFlipbook = makeMat('mat_vfx_arc_flipbook', 'emissive_core', {
        color: '#FFFFFF', map: texElectricFlip, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.16, metalness: 0.0, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.85,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.85, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_vfx_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.98,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.98, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_vfx_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.0, transparent: true, opacity: 0.34,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.62,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.62, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const fxPreset = roleProfile.materialEffects || { scrollUV: [0, -1.8], pulseHz: 2.2, pulseAmpRange: [0.75, 1.35], flipbookFps: 18 };
    registerMaterialEffect(matShockMask, { scrollUV: [0.45, 0], pulseHz: 1.8, pulseAmpRange: [0.75, 1.30] });
    registerMaterialEffect(matBoltMask, { scrollUV: fxPreset.scrollUV || [0, -1.8], pulseHz: 2.6, pulseAmpRange: [0.80, 1.40] });
    registerMaterialEffect(matArcFlipbook, { flipbookGrid: [4, 4], flipbookFps: fxPreset.flipbookFps || 18, pulseHz: 2.2, pulseAmpRange: [0.75, 1.35] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vfx_stone) matByName.mat_vfx_stone.color.set(p.stone);
        if (matByName.mat_vfx_cloud) matByName.mat_vfx_cloud.color.set(p.cloud);
        if (matByName.mat_vfx_bezel) matByName.mat_vfx_bezel.color.set(p.bezel);
        for (const [mName, dInt, nInt] of [
            ['mat_vfx_rune_mask', 0.82, 1.55],
            ['mat_vfx_shock_mask', 0.78, 1.50],
            ['mat_vfx_bolt_mask', 0.88, 1.65],
            ['mat_vfx_arc_flipbook', 0.85, 1.60],
            ['mat_vfx_core_solid', 0.98, 1.85],
            ['mat_vfx_halo_blend', 0.62, 1.35]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const backingGeo = makeLatheProfile([
        [0, 0], [L.rOuter * 1.06, 0], [L.rOuter * 1.02, 0.014],
        [L.rInner * 0.62, 0.016], [0, 0.012]
    ], 24);
    const backing = markNamedPart(makeMesh('vfx_daylight_backing', backingGeo, matBacking));
    animGroup.add(backing);
    backingGeo.dispose();

    const bezelGeo = makeLatheProfile([
        [0, 0.014], [L.rOuter * 0.94, 0.014], [L.rOuter * 0.94, 0.032],
        [L.rOuter * 0.84, 0.038], [L.rOuter * 0.82, 0.022], [0, 0.018]
    ], 24);
    const bezel = markNamedPart(makeMesh('vfx_crater_bezel', bezelGeo, matBezel));
    animGroup.add(bezel);
    bezelGeo.dispose();

    const basaltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.125 * L.hScale, 0)));
    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.42;
        const rad = L.rOuter * (0.86 + (r % 2) * 0.06);
        const rock = makeMesh(`vfx_basalt_rock_${r + 1}`, basaltGeo, matStone);
        rock.scale.set(1.15, 0.72 + (r % 2) * 0.22, 0.95);
        rock.position.set(Math.cos(ang) * rad, 0.055 * L.hScale, Math.sin(ang) * rad);
        rock.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(rock);
    }
    basaltGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0.044, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const runeDiscGeo = new THREE.RingGeometry(L.rInner * 0.55, L.rOuter * 0.82, 28);
    runeDiscGeo.rotateX(-Math.PI * 0.5);
    const runeDisc = makeMesh('vfx_impact_rune_disc', runeDiscGeo, matRuneMask, false);
    runeDisc.userData.allowFloat = true;
    ringOuterPivot.add(runeDisc);
    runeDiscGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * L.hScale, 0)));
    for (let s = 0; s < branchCount; s++) {
        const ang = (s / branchCount) * Math.PI * 2;
        const rOrbit = L.rOuter * 0.72;
        const yLev = (0.28 + (s % 2) * 0.24) * L.hScale;
        const sh = makeMesh(`vfx_fulgurite_shard_${s + 1}`, shardGeo, matStone);
        sh.scale.set(0.75, 1.55, 0.75);
        sh.position.set(Math.cos(ang) * rOrbit, yLev, Math.sin(ang) * rOrbit);
        sh.rotation.set(0.28, ang, -0.22);
        sh.userData.allowFloat = true;
        ringOuterPivot.add(sh);
    }
    shardGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0.14 * L.hScale, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 1.1 }
    }));

    for (let a = 0; a < 3; a++) {
        const arcGeo = makeShockwaveRingGeo(L.rInner * 0.72, L.rInner * 1.12, 0.14 * L.hScale, {
            arcDeg: 105, startDeg: a * 120, waveCount: 4, waveAmp: 0.035 * L.hScale
        });
        const arcM = makeMesh(`vfx_shock_arc_${a + 1}`, arcGeo, matShockMask, false);
        arcM.userData.allowFloat = true;
        ringInnerPivot.add(arcM);
        arcGeo.dispose();
    }

    for (let k = 0; k < 3; k++) {
        const baseAng = (k / 3) * Math.PI * 2 + 0.25;
        const pts = [];
        for (let step = 0; step <= 7; step++) {
            const t = step / 7;
            const ang = baseAng + t * Math.PI * 0.85;
            const rad = (0.34 - 0.10 * Math.sin(t * Math.PI)) * L.rOuter;
            const y = t * (L.boltTopY - 0.24 * L.hScale);
            const jag = (step % 2 === 0 ? 1 : -1) * 0.035 * L.hScale;
            pts.push([Math.cos(ang) * (rad + jag), y, Math.sin(ang) * (rad - jag)]);
        }
        const ribGeo = makeTaperedTube(pts, [0.008 * L.hScale, 0.028 * L.hScale, 0.022 * L.hScale, 0.006 * L.hScale], 14, 6, {
            profile: 'ribbon', aspect: 2.2, vfxFadeEnds: true
        });
        const ribMesh = makeMesh(`vfx_discharge_ribbon_${k + 1}`, ribGeo, matArcFlipbook, false);
        ribMesh.userData.allowFloat = true;
        ringInnerPivot.add(ribMesh);
        ribGeo.dispose();
    }

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 1.25 }
    }));

    const coreGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rCoreOrb, 1));
    const corePair = makeVolumetricShellPair('vfx_impact_core', coreGeo, matCoreSolid, matHaloBlend, { coreScale: 0.72 });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    floatPivot.add(corePair.group);
    coreGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.048 * L.hScale, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.4;
        const mote = makeMesh(`vfx_spark_mote_${m + 1}`, moteGeo, matCoreSolid, false);
        mote.position.set(Math.cos(ma) * 0.34 * L.hScale, (m % 2 === 0 ? 0.16 : -0.10) * L.hScale, Math.sin(ma) * 0.34 * L.hScale);
        mote.userData.allowFloat = true;
        floatPivot.add(mote);
    }
    moteGeo.dispose();

    const mainBoltGeo = makeLightningBoltGeo([0, L.coreY * 0.75, 0], [0, L.boltTopY, 0], {
        segments: 12, jaggedness: 0.14 * L.hScale, radius: L.rMainBolt, branches: 2, seed: 101, vfxFadeEnds: false
    });
    const mainBolt = markNamedPart(makeMesh('vfx_main_bolt_core', mainBoltGeo, matCoreSolid, false));
    mainBolt.userData.allowFloat = true;
    animGroup.add(mainBolt);
    mainBoltGeo.dispose();

    const sheathBoltGeo = makeLightningBoltGeo([0, L.coreY * 0.65, 0], [0, L.boltTopY, 0], {
        segments: 11, jaggedness: 0.21 * L.hScale, radius: L.rSheathBolt, branches: 2, seed: 217, vfxFadeEnds: true
    });
    const sheathBolt = markNamedPart(makeMesh('vfx_main_bolt_sheath', sheathBoltGeo, matBoltMask, false));
    sheathBolt.userData.allowFloat = true;
    animGroup.add(sheathBolt);
    sheathBoltGeo.dispose();

    for (let b = 0; b < branchCount; b++) {
        const ang = (b / branchCount) * Math.PI * 2 + 0.18;
        const startY = L.coreY + (0.34 + (b % 3) * 0.22) * (L.boltTopY - L.coreY);
        const endR = L.rOuter * (0.58 + (b % 2) * 0.18);
        const endY = (0.14 + (b % 2) * 0.24) * L.hScale;
        const forkGeo = makeLightningBoltGeo(
            [0, startY, 0],
            [Math.cos(ang) * endR, endY, Math.sin(ang) * endR],
            { segments: 7, jaggedness: 0.11 * L.hScale, radius: L.rForkBolt, branches: 1, seed: 300 + b * 37, vfxFadeEnds: true }
        );
        const forkMesh = makeMesh(`vfx_fork_bolt_${b + 1}`, forkGeo, matBoltMask, false);
        forkMesh.userData.allowFloat = true;
        animGroup.add(forkMesh);
        forkGeo.dispose();
    }

    if (hasStormCrown) {
        const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [0, L.crownY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.65 }
        }));

        const mainCloudGeo = makeSmoothBlob(0.32 * L.hScale, {
            wSeg: 14, hSeg: 10, amp: 0.16, freq: 2.4, scaleX: 1.48, scaleY: 0.62, scaleZ: 1.32, seed: 41
        });
        const mainCloud = markNamedPart(makeMesh('vfx_storm_cloud_main', mainCloudGeo, matCloud));
        mainCloud.userData.allowFloat = true;
        crownPivot.add(mainCloud);
        mainCloudGeo.dispose();

        const lobeOffsets = [
            [0.34 * L.hScale, -0.04 * L.hScale, 0.14 * L.hScale, 0.22 * L.hScale, 53],
            [-0.32 * L.hScale, -0.02 * L.hScale, -0.18 * L.hScale, 0.24 * L.hScale, 67],
            [0.06 * L.hScale, 0.08 * L.hScale, -0.28 * L.hScale, 0.20 * L.hScale, 89]
        ];
        for (const [idx, [lx, ly, lz, rLobe, seedVal]] of lobeOffsets.entries()) {
            const lobeGeo = makeSmoothBlob(rLobe, {
                wSeg: 12, hSeg: 8, amp: 0.15, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.18, seed: seedVal
            });
            const lobeMesh = makeMesh(`vfx_storm_cloud_lobe_${idx + 1}`, lobeGeo, matCloud);
            lobeMesh.position.set(lx, ly, lz);
            lobeMesh.userData.allowFloat = true;
            crownPivot.add(lobeMesh);
            lobeGeo.dispose();
        }

        for (let c = 0; c < 2; c++) {
            const crownArcGeo = makeShockwaveRingGeo(0.28 * L.hScale, 0.56 * L.hScale, 0.10 * L.hScale, {
                arcDeg: 120, startDeg: c * 180 + 25, waveCount: 3, waveAmp: 0.025 * L.hScale
            });
            const crownArc = makeMesh(`vfx_crown_arc_${c + 1}`, crownArcGeo, matShockMask, false);
            crownArc.position.set(0, -0.14 * L.hScale, 0);
            crownArc.userData.allowFloat = true;
            crownPivot.add(crownArc);
            crownArcGeo.dispose();
        }
    }

    addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'], provides: 'vfx_impact' });
    addSocket('strike_top', animGroup, [0, L.boltTopY, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_lightning_bounds', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backing, { name: 'col_impact_base', type: 'box', parentNode: animGroup, layer: 'prop' });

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