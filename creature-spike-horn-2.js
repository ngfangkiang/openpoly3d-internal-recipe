// Asset: creature_spike_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Curved keratin monster trophy horn with parametric bone spikes, riveted collar, arcane gem core, and skinned bone charm.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'creature_spike_horn',
    name: 'Creature Spike Horn',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'monster_trophy'],
    sceneTags: ['horn', 'spike', 'creature', 'monster', 'loot', 'pickup', 'trophy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornCurve: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.95, step: 0.1 },
        spikeCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasTrophyMount: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apex Wyrm Horn',
            values: { rarity: 'epic', accentColor: '', hornCurve: 0.65, spikeCount: 3, hasTrophyMount: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Beast Horn',
            values: { rarity: 'common', accentColor: '', hornCurve: 0.35, spikeCount: 1, hasTrophyMount: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Elder Behemoth Horn',
            values: { rarity: 'legendary', accentColor: '', hornCurve: 0.95, spikeCount: 5, hasTrophyMount: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Runic Night Trophy',
            values: { rarity: 'epic', accentColor: '#00E5FF', hornCurve: 0.75, spikeCount: 4, hasTrophyMount: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raw Tundra Horn',
            values: { rarity: 'rare', accentColor: '#FF9E2C', hornCurve: 0.55, spikeCount: 2, hasTrophyMount: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['creature_fang_dagger', 'beast_claw_amulet', 'dragon_scale_pouch', 'monster_bone_club'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeBonePivot, makeSkinnedTube, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornCurve = clamp(options.hornCurve, 0.35, 0.95, 0.65);
    const spikeCount = clampInt(options.spikeCount, 1, 5, 3);
    const hasTrophyMount = options.hasTrophyMount !== undefined ? Boolean(options.hasTrophyMount) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, hornCurve, spikeCount, hasTrophyMount, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { horn: '#C9B393', tip: '#4A433D', root: '#E5DAC4', metal: '#6E7682', leather: '#6B4426', glow: '#FF9E2C' },
        rare: { horn: '#9EB3BE', tip: '#2C3A47', root: '#D8E0E4', metal: '#9AA7B8', leather: '#4F3728', glow: '#00E5FF' },
        epic: { horn: '#B58E6D', tip: '#36263A', root: '#DFCBB2', metal: '#D4A24C', leather: '#5A3622', glow: '#FF3B6B' },
        legendary: { horn: '#8F5B48', tip: '#221C24', root: '#D9C2A3', metal: '#E6B84C', leather: '#4E2A1E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornCurve,
        spikeCount,
        rRootOuter: 0.118 * S,
        rRootInner: 0.088 * S,
        rootH: 0.056 * S,
        rHornBase: 0.082 * S,
        rHornTip: 0.008 * S,
        hornH: (0.37 + 0.08 * hornCurve) * S,
        curveZ: (0.10 + 0.12 * hornCurve) * S,
        curveX: 0.024 * S,
        rRivet: 0.0085 * S,
        rGem: 0.024 * S,
        tagW: 0.044 * S,
        tagH: 0.058 * S,
        tagD: 0.008 * S
    });

    const matRoot = makeMat('mat_horn_root', 'stone_mineral', {
        color: pal.root, roughness: 0.86, metalness: 0.02,
        microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matHorn = makeMat('mat_horn_keratin', 'primary_surface', {
        color: pal.horn, roughness: 0.48, metalness: 0.04,
        microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matTip = makeMat('mat_horn_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.30, metalness: 0.08, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_horn_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matMetal = makeMat('mat_horn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCore = makeMat('mat_horn_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_horn_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3A2314';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
        ctx.fillStyle = '#3A2314';
        for (let k = -1; k <= 1; k++) {
            const cx = w * 0.5 + k * w * 0.16;
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.045, h * 0.72);
            ctx.quadraticCurveTo(cx + k * w * 0.03, h * 0.42, cx + k * w * 0.06, h * 0.24);
            ctx.quadraticCurveTo(cx + w * 0.045, h * 0.46, cx + w * 0.035, h * 0.72);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.78, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_root) matByName.mat_horn_root.color.set(p.root);
        if (matByName.mat_horn_keratin) matByName.mat_horn_keratin.color.set(p.horn);
        if (matByName.mat_horn_tip) matByName.mat_horn_tip.color.set(p.tip);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_metal) matByName.mat_horn_metal.color.set(p.metal);
        if (matByName.mat_horn_core) {
            matByName.mat_horn_core.color.set(g);
            setDayEmissive(matByName.mat_horn_core, g, 0.38);
            setNightEmissive(matByName.mat_horn_core, g, 1.55);
        }
    });

    const evalHornPoint = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const x = L.curveX * Math.sin(u * Math.PI * 0.92);
        const y = L.rootH * 0.42 + L.hornH * (u * 1.16 - 0.16 * u * u * u);
        const z = -L.curveZ * 0.32 + L.curveZ * (0.28 * u + 1.05 * Math.pow(u, 1.85)) - L.curveZ * 0.36 * Math.sin(u * Math.PI);
        return [x, y, z];
    };

    const evalHornTangent = (t) => {
        const dt = 0.02;
        const p0 = evalHornPoint(Math.max(0, t - dt));
        const p1 = evalHornPoint(Math.min(1, t + dt));
        return new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    };

    const evalHornRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        return L.rHornTip + (L.rHornBase - L.rHornTip) * Math.pow(1 - u, 1.28);
    };

    const orientYToVec = (obj, dirVec) => {
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.clone().normalize());
        obj.quaternion.copy(q);
    };

    const rootBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rRootOuter * 0.94, 0],
        [L.rRootOuter, L.rootH * 0.28],
        [L.rRootOuter * 0.92, L.rootH * 0.72],
        [L.rRootInner * 1.06, L.rootH],
        [L.rHornBase * 0.92, L.rootH * 0.92],
        [0, L.rootH * 0.88]
    ], 16));
    const rootBaseMesh = markNamedPart(makeMesh('horn_root_base', rootBaseGeo, matRoot));
    rootBaseMesh.position.set(0, 0, -L.curveZ * 0.32);
    animGroup.add(rootBaseMesh);
    rootBaseGeo.dispose();

    const marrowGeo = makeLatheProfile([
        [0, L.rootH * 0.84],
        [L.rHornBase * 0.96, L.rootH * 0.84],
        [L.rHornBase * 0.90, L.rootH * 1.06],
        [0, L.rootH * 1.06]
    ], 14);
    const marrowMesh = makeMesh('horn_marrow_core', marrowGeo, matRoot);
    marrowMesh.position.set(0, 0, -L.curveZ * 0.32);
    animGroup.add(marrowMesh);
    marrowGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI + (rand() - 0.5) * 0.16;
        const lobeGeo = makeRoundedBox(0.056 * S, 0.044 * S, 0.064 * S, 0.016 * S, 2, 2.4);
        const lobe = makeMesh(`horn_root_lobe_${i + 1}`, lobeGeo, matRoot);
        const rLobe = L.rRootOuter * 0.72;
        lobe.position.set(Math.cos(ang) * rLobe, 0.022 * S, -L.curveZ * 0.32 + Math.sin(ang) * rLobe);
        lobe.rotation.set((rand() - 0.5) * 0.08, -ang, (rand() - 0.5) * 0.08);
        animGroup.add(lobe);
        lobeGeo.dispose();
    }

    const shaftPts = [];
    const shaftRadii = [];
    const shaftSteps = 10;
    for (let i = 0; i <= shaftSteps; i++) {
        const t = (i / shaftSteps) * 0.84;
        shaftPts.push(evalHornPoint(t));
        shaftRadii.push(evalHornRadius(t));
    }
    const shaftGeo = makeTaperedTube(shaftPts, shaftRadii, 22, 14, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('horn_main_shaft', shaftGeo, matHorn)));
    shaftGeo.dispose();

    const tipPts = [];
    const tipRadii = [];
    for (let i = 0; i <= 5; i++) {
        const t = 0.74 + (i / 5) * 0.26;
        tipPts.push(evalHornPoint(t));
        const rBaseTip = evalHornRadius(t);
        tipRadii.push(i === 0 ? rBaseTip * 1.06 : rBaseTip * 1.03);
    }
    const tipGeo = makeTaperedTube(tipPts, tipRadii, 12, 12, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('horn_obsidian_tip', tipGeo, matTip)));
    tipGeo.dispose();

    const ringTs = [0.12, 0.24, 0.36, 0.48, 0.60];
    for (let i = 0; i < ringTs.length; i++) {
        const t = ringTs[i];
        const pt = evalHornPoint(t);
        const tan = evalHornTangent(t);
        const rCore = evalHornRadius(t);
        const rOuter = rCore + (0.011 - i * 0.0012) * S;
        const hRing = (0.018 - i * 0.0015) * S;
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCore * 0.82, -hRing * 0.5],
            [rOuter, -hRing * 0.18],
            [rOuter * 1.02, hRing * 0.15],
            [rCore * 0.82, hRing * 0.5]
        ], 14));
        const ringMesh = makeMesh(`horn_growth_ring_${i + 1}`, ringGeo, i % 2 === 0 ? matRoot : matHorn);
        ringMesh.position.set(pt[0], pt[1], pt[2]);
        orientYToVec(ringMesh, tan);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const spurBasePt = evalHornPoint(0.16);
    const spurPts = [
        [spurBasePt[0] - 0.012 * S, spurBasePt[1], spurBasePt[2] - 0.018 * S],
        [spurBasePt[0] - 0.058 * S, spurBasePt[1] + 0.032 * S, spurBasePt[2] - 0.068 * S],
        [spurBasePt[0] - 0.088 * S, spurBasePt[1] + 0.086 * S, spurBasePt[2] - 0.095 * S]
    ];
    const sideSpurGeo = makeTaperedTube(spurPts, [0.028 * S, 0.018 * S, 0.005 * S], 10, 10, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('horn_side_spur', sideSpurGeo, matTip)));
    sideSpurGeo.dispose();

    const sideCollarGeo = makeLatheProfile([
        [0.022 * S, -0.008 * S], [0.035 * S, 0], [0.022 * S, 0.010 * S]
    ], 12);
    const sideCollar = makeMesh('horn_side_spur_collar', sideCollarGeo, matRoot);
    sideCollar.position.set(spurPts[0][0] - 0.022 * S, spurPts[0][1] + 0.012 * S, spurPts[0][2] - 0.025 * S);
    orientYToVec(sideCollar, new THREE.Vector3(-0.62, 0.46, -0.68));
    animGroup.add(sideCollar);
    sideCollarGeo.dispose();

    for (let i = 0; i < L.spikeCount; i++) {
        const frac = L.spikeCount === 1 ? 0.46 : 0.28 + (i / (L.spikeCount - 1)) * 0.44;
        const basePt = evalHornPoint(frac);
        const tan = evalHornTangent(frac);
        const rHost = evalHornRadius(frac);
        const sideSign = i % 2 === 0 ? 1 : -1;
        const sideSpread = i === 0 ? 0.15 : 0.48 * sideSign;
        const outDir = new THREE.Vector3(sideSpread, 0.42 + frac * 0.25, -0.78 + frac * 0.22).normalize();
        const spikeLen = (0.092 - frac * 0.036) * S;
        const rSpikeBase = Math.max(0.011 * S, rHost * 0.36);

        const p0 = [
            basePt[0] + outDir.x * (rHost * 0.32),
            basePt[1] + outDir.y * (rHost * 0.32),
            basePt[2] + outDir.z * (rHost * 0.32)
        ];
        const p1 = [
            basePt[0] + outDir.x * (rHost * 0.85 + spikeLen * 0.52) + tan.x * spikeLen * 0.14,
            basePt[1] + outDir.y * (rHost * 0.85 + spikeLen * 0.52) + tan.y * spikeLen * 0.20,
            basePt[2] + outDir.z * (rHost * 0.85 + spikeLen * 0.52) + tan.z * spikeLen * 0.14
        ];
        const p2 = [
            basePt[0] + outDir.x * (rHost * 0.85 + spikeLen) + tan.x * spikeLen * 0.32,
            basePt[1] + outDir.y * (rHost * 0.85 + spikeLen) + tan.y * spikeLen * 0.42,
            basePt[2] + outDir.z * (rHost * 0.85 + spikeLen) + tan.z * spikeLen * 0.32
        ];

        const spikeGeo = makeTaperedTube([p0, p1, p2], [rSpikeBase, rSpikeBase * 0.58, 0.004 * S], 10, 8, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh(`horn_spike_${i + 1}`, spikeGeo, matTip)));
        spikeGeo.dispose();

        const scGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rSpikeBase * 0.75, -0.007 * S],
            [rSpikeBase * 1.32, 0],
            [rSpikeBase * 0.78, 0.009 * S]
        ], 10));
        const scMesh = makeMesh(`horn_spike_collar_${i + 1}`, scGeo, matRoot);
        scMesh.position.set(
            basePt[0] + outDir.x * (rHost * 0.88),
            basePt[1] + outDir.y * (rHost * 0.88),
            basePt[2] + outDir.z * (rHost * 0.88)
        );
        orientYToVec(scMesh, outDir);
        animGroup.add(scMesh);
        scGeo.dispose();
    }

    if (hasTrophyMount) {
        const collarT = 0.20;
        const cPt = evalHornPoint(collarT);
        const cTan = evalHornTangent(collarT);
        const rCollarHost = evalHornRadius(collarT);
        const rCollarOut = rCollarHost + 0.016 * S;
        const collarH = 0.044 * S;

        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCollarHost * 0.88, -collarH * 0.5],
            [rCollarOut, -collarH * 0.44],
            [rCollarOut * 1.03, 0],
            [rCollarOut, collarH * 0.44],
            [rCollarHost * 0.88, collarH * 0.5]
        ], 18));
        const collarMesh = markNamedPart(makeMesh('horn_trophy_collar', collarGeo, matMetal));
        collarMesh.position.set(cPt[0], cPt[1], cPt[2]);
        orientYToVec(collarMesh, cTan);
        animGroup.add(collarMesh);
        collarGeo.dispose();

        const collarQuat = collarMesh.quaternion.clone();
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const localPos = new THREE.Vector3(Math.cos(ang) * (rCollarOut + 0.002 * S), 0, Math.sin(ang) * (rCollarOut + 0.002 * S));
            localPos.applyQuaternion(collarQuat).add(new THREE.Vector3(cPt[0], cPt[1], cPt[2]));
            const rivet = makeMesh(`horn_collar_rivet_${i + 1}`, rivetGeo, matMetal);
            rivet.position.copy(localPos);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        for (let w = 0; w < 2; w++) {
            const wrapT = 0.11 + w * 0.042;
            const wPt = evalHornPoint(wrapT);
            const wTan = evalHornTangent(wrapT);
            const rWrap = evalHornRadius(wrapT) + 0.009 * S;
            const wQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), wTan);
            const strapPts = [];
            for (let k = 0; k <= 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                const v = new THREE.Vector3(Math.cos(a) * rWrap, Math.sin(a * 2 + w) * 0.006 * S, Math.sin(a) * rWrap);
                v.applyQuaternion(wQuat).add(new THREE.Vector3(wPt[0], wPt[1], wPt[2]));
                strapPts.push([v.x, v.y, v.z]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 18, 6, { profile: 'strap', closed: true });
            animGroup.add(makeMesh(`horn_leather_wrap_${w + 1}`, strapGeo, matLeather));
            strapGeo.dispose();
        }

        const gemWorldDir = new THREE.Vector3(0, 0, 1).applyQuaternion(collarQuat).normalize();
        const gemPos = new THREE.Vector3(cPt[0], cPt[1], cPt[2]).addScaledVector(gemWorldDir, rCollarOut + 0.011 * S);

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGem * 0.72, -0.010 * S],
            [L.rGem * 1.28, -0.006 * S],
            [L.rGem * 1.18, 0.008 * S],
            [L.rGem * 0.84, 0.008 * S]
        ], 10));
        const bezelMesh = markNamedPart(makeMesh('horn_rune_bezel', bezelGeo, matMetal));
        bezelMesh.position.copy(gemPos).addScaledVector(gemWorldDir, -0.004 * S);
        orientYToVec(bezelMesh, gemWorldDir);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [gemPos.x, gemPos.y, gemPos.z], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z' }
        });
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        const gemMesh = markNamedPart(makeMesh('horn_rune_gem', gemGeo, matCore));
        gemMesh.scale.set(0.86, 1.16, 0.74);
        corePivot.add(gemMesh);
        gemGeo.dispose();

        const tagDir = new THREE.Vector3(1, 0, 0.25).normalize().applyQuaternion(collarQuat).normalize();
        const tagAnchor = new THREE.Vector3(cPt[0], cPt[1], cPt[2]).addScaledVector(tagDir, rCollarOut + 0.004 * S);
        const tagCenter = new THREE.Vector3(tagAnchor.x + 0.018 * S, Math.max(0.068 * S, tagAnchor.y - 0.036 * S), tagAnchor.z + 0.010 * S);

        const cordGeo = makeTaperedTube([
            [tagAnchor.x - tagDir.x * 0.008 * S, tagAnchor.y, tagAnchor.z - tagDir.z * 0.008 * S],
            [(tagAnchor.x + tagCenter.x) * 0.5, tagAnchor.y - 0.008 * S, (tagAnchor.z + tagCenter.z) * 0.5],
            [tagCenter.x, tagCenter.y + L.tagH * 0.42, tagCenter.z]
        ], 0.0042 * S, 8, 6, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('horn_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('horn_trophy_tag', tagGeo, matLeather));
        tagMesh.position.copy(tagCenter);
        tagMesh.rotation.set(0.06, 0.55, -0.08);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('horn_trophy_decal', tagMesh, matTagDecal, [L.tagW * 0.80, L.tagH * 0.80], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        const tasselAnchor = new THREE.Vector3(cPt[0], cPt[1], cPt[2]).addScaledVector(
            new THREE.Vector3(-1, 0, 0.35).normalize().applyQuaternion(collarQuat),
            rCollarOut + 0.004 * S
        );
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [tasselAnchor.x, tasselAnchor.y, tasselAnchor.z], {
            role: 'tassel_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-24, 24], z: [-24, 24] }
        });
        const tasselLen = Math.min(0.075 * S, Math.max(0.048 * S, tasselAnchor.y - 0.036 * S));
        const tasselRig = makeSkinnedTube('horn_charm_tassel', [
            [0, 0, 0],
            [-0.012 * S, -tasselLen * 0.48, 0.006 * S],
            [-0.018 * S, -tasselLen, 0.010 * S]
        ], [0.0055 * S, 0.0045 * S, 0.004 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 6
        });

        const charmBeadGeo = makeLatheProfile([
            [0, -0.014 * S], [0.011 * S, -0.006 * S], [0.012 * S, 0.005 * S], [0, 0.012 * S]
        ], 10);
        const charmBead = makeMesh('horn_bone_charm', charmBeadGeo, matRoot);
        charmBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.004 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(charmBead);
        charmBeadGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.hornH * 0.44, L.curveZ * 0.22], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_horn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}