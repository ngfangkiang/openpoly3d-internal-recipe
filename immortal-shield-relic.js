// Asset: immortal_shield_relic | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)
export const meta = {
    id: 'immortal_shield_relic',
    name: 'Immortal Shield Relic',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'relic_ward'],
    sceneTags: ['weapon', 'shield', 'relic', 'immortal', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.04 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.96, step: 0.04 },
        hasWingCrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Immortal Aegis Relic', values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.58, shieldHeight: 0.78, hasWingCrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sanctum Buckler', values: { rarity: 'rare', accentColor: '', shieldWidth: 0.46, shieldHeight: 0.62, hasWingCrests: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Bulwark', values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.72, shieldHeight: 0.96, hasWingCrests: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Ward (Night)', values: { rarity: 'epic', accentColor: '#00E5FF', shieldWidth: 0.62, shieldHeight: 0.82, hasWingCrests: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Templar Kite Shield', values: { rarity: 'epic', accentColor: '#FF9E2C', shieldWidth: 0.54, shieldHeight: 0.86, hasWingCrests: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_ranger', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.46, 0.72, 0.58);
    const shieldHeight = clamp(options.shieldHeight, 0.62, 0.96, 0.78);
    const hasWingCrests = options.hasWingCrests !== undefined ? Boolean(options.hasWingCrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldWidth, shieldHeight, hasWingCrests, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { plate: '#C4D0DC', trim: '#9AA8B8', steel: '#343B46', leather: '#4A3222', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { plate: '#443B60', trim: '#C99B48', steel: '#252936', leather: '#3D2634', cloth: '#7E4FD6', glow: '#A371F7' },
        legendary: { plate: '#EFE6D5', trim: '#D4A24C', steel: '#323842', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wScaled = shieldWidth * S;
    const hScaled = shieldHeight * S;
    const hTopVal = hScaled * 0.44;
    const hBotVal = hScaled * 0.56;
    const zCoreCenterVal = 0.078 * S;
    const coreThickVal = 0.042 * S;
    const rimThickVal = 0.064 * S;
    const minDim = Math.min(wScaled, hScaled);

    const L = strictLayout({
        S,
        w: wScaled,
        h: hScaled,
        hTop: hTopVal,
        hBot: hBotVal,
        zCoreCenter: zCoreCenterVal,
        coreThick: coreThickVal,
        rimThick: rimThickVal,
        zFront: zCoreCenterVal + coreThickVal * 0.5,
        zRear: zCoreCenterVal - coreThickVal * 0.5,
        coreY: -0.02 * S,
        crestY: hTopVal * 0.58,
        rBezelOuter: minDim * 0.165,
        rBezelInner: minDim * 0.112,
        rCoreGem: minDim * 0.095,
        rCrest: minDim * 0.115,
        rRing: minDim * 0.188,
        rRivet: 0.011 * S,
        gripLen: 0.185 * S,
        rGrip: 0.020 * S,
        hasWingCrests: hasWingCrests ? 1 : 0
    });

    const matPlate = makeMat('mat_shield_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.45,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_shield_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_shield_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_shield_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_shield_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shield_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shield_plate) matByName.mat_shield_plate.color.set(p.plate);
        if (matByName.mat_shield_trim) matByName.mat_shield_trim.color.set(p.trim);
        if (matByName.mat_shield_steel) matByName.mat_shield_steel.color.set(p.steel);
        if (matByName.mat_shield_leather) matByName.mat_shield_leather.color.set(p.leather);
        if (matByName.mat_shield_cloth) matByName.mat_shield_cloth.color.set(p.cloth);
        if (matByName.mat_shield_gem) {
            matByName.mat_shield_gem.color.set(g);
            setDayEmissive(matByName.mat_shield_gem, g, 0.35);
            setNightEmissive(matByName.mat_shield_gem, g, 1.45);
        }
    });

    const makeKitePoints = (sx, sy) => {
        const hw = L.w * 0.5 * sx;
        const ht = L.hTop * sy;
        const hb = L.hBot * sy;
        return [
            [0, ht],
            [-hw * 0.82, ht * 0.86],
            [-hw, ht * 0.46],
            [-hw * 0.86, -hb * 0.18],
            [-hw * 0.48, -hb * 0.70],
            [0, -hb],
            [hw * 0.48, -hb * 0.70],
            [hw * 0.86, -hb * 0.18],
            [hw, ht * 0.46],
            [hw * 0.82, ht * 0.86]
        ];
    };

    const makeCirclePts = (radius, segs, reverse) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return reverse ? pts.reverse() : pts;
    };

    // Layer 1: Inner Enamel/Ceramic Relic Core Plate
    const corePts = makeKitePoints(0.89, 0.90);
    const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corePts, L.coreThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.12);
    const coreMesh = markNamedPart(makeMesh('shield_core_plate', coreGeo, matPlate));
    coreMesh.position.set(0, 0, L.zCoreCenter);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // Layer 2: Outer Gilded Rim Frame (Hollowed around Inner Core)
    const outerPts = makeKitePoints(1.0, 1.0);
    const innerHolePts = makeKitePoints(0.79, 0.81).reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimThick, 0.015 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2, holes: [innerHolePts]
    }), 0.16);
    const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.zCoreCenter);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Layer 3: Front Structural Cross-Ribs, Corner Caps & Rim Rivets
    const ribVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.h * 0.78, 0.018 * S, 0.008 * S, 2, 2.4));
    const ribV = markNamedPart(makeMesh('shield_front_rib_v', ribVGeo, matTrim));
    ribV.position.set(0, -L.h * 0.04, L.zFront + 0.006 * S);
    animGroup.add(ribV);
    ribVGeo.dispose();

    const ribHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.74, 0.042 * S, 0.016 * S, 0.008 * S, 2, 2.4));
    const ribH = makeMesh('shield_front_rib_h', ribHGeo, matSteel);
    ribH.position.set(0, L.coreY, L.zFront + 0.002 * S);
    animGroup.add(ribH);
    ribHGeo.dispose();

    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.072 * S, L.rimThick + 0.018 * S, 0.016 * S, 2, 2.4));
    for (const [idx, sx] of [-1, 1].entries()) {
        const cap = makeMesh(`shield_shoulder_cap_${idx === 0 ? 'r' : 'l'}`, cornerCapGeo, matSteel);
        cap.position.set(sx * L.w * 0.46, L.hTop * 0.56, L.zCoreCenter);
        cap.rotation.z = sx * -0.26;
        animGroup.add(cap);
    }
    cornerCapGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, L.rimThick + 0.018 * S, 0.018 * S, 2, 2.4));
    const tipCap = makeMesh('shield_bottom_tip_cap', tipCapGeo, matSteel);
    tipCap.position.set(0, -L.hBot + 0.025 * S, L.zCoreCenter);
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetAnchors = [
        [0, L.hTop * 0.90],
        [-L.w * 0.36, L.hTop * 0.80], [L.w * 0.36, L.hTop * 0.80],
        [-L.w * 0.44, L.hTop * 0.14], [L.w * 0.44, L.hTop * 0.14],
        [-L.w * 0.36, -L.hBot * 0.34], [L.w * 0.36, -L.hBot * 0.34],
        [-L.w * 0.20, -L.hBot * 0.72], [L.w * 0.20, -L.hBot * 0.72]
    ];
    for (let i = 0; i < rivetAnchors.length; i++) {
        const [rx, ry] = rivetAnchors[i];
        const riv = makeMesh(`shield_rim_rivet_${i}`, rivetGeo, matPlate);
        riv.position.set(rx, ry, L.zCoreCenter + L.rimThick * 0.50);
        animGroup.add(riv);
    }

    // Upper Heraldry Medallion Plaque + 512px Circular Relic Crest Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCirclePts(L.rCrest, 16, false), 0.018 * S, 0.005 * S, {
        axis: 'z', bevelSegments: 2
    }), 0.14);
    const plaqueMesh = markNamedPart(makeMesh('shield_crest_plaque', plaqueGeo, matSteel));
    plaqueMesh.position.set(0, L.crestY, L.zFront + 0.014 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_shield_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.steel;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(a);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.34);
            ctx2d.lineTo(w * 0.06, -w * 0.14);
            ctx2d.lineTo(-w * 0.06, -w * 0.14);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.trim;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.15, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.26 });
    const decalDiam = L.rCrest * 1.72;
    mountSurfaceDecal('shield_crest_decal', plaqueMesh, crestDecalMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 4: Recessed Immortal Energy Core Housing + Rotating core_pivot
    const chamberGeo = makeBeveledExtrude(makeCirclePts(L.rBezelInner * 1.12, 12, false), 0.016 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 1
    });
    const chamberMesh = makeMesh('shield_core_chamber', chamberGeo, matSteel);
    chamberMesh.position.set(0, L.coreY, L.zFront + 0.012 * S);
    animGroup.add(chamberMesh);
    chamberGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCirclePts(L.rBezelOuter, 8, false), 0.032 * S, 0.008 * S, {
        axis: 'z', bevelSegments: 2, holes: [makeCirclePts(L.rBezelInner, 8, true)]
    }), 0.16);
    const bezelMesh = markNamedPart(makeMesh('shield_core_bezel', bezelGeo, matTrim));
    bezelMesh.position.set(0, L.coreY, L.zFront + 0.022 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.028 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`shield_core_prong_${i}`, prongGeo, matTrim);
        prong.position.set(Math.cos(a) * L.rBezelInner * 1.05, L.coreY + Math.sin(a) * L.rBezelInner * 1.05, L.zFront + 0.032 * S);
        prong.rotation.z = a - Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.zFront + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.16);
    gemGeo.scale(0.84, 1.18, 0.68);
    const gemMesh = makeMesh('shield_immortal_gem', gemGeo, matGem, false);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Structural Toggle: Immortal Wing Crests, Crown Finial, Orbiting Halo Ring & Relic Tassel
    if (hasWingCrests) {
        const wingOuterPts = [
            [0, -0.04 * S], [0.11 * S, 0.03 * S], [0.20 * S, 0.14 * S],
            [0.14 * S, 0.16 * S], [0.06 * S, 0.10 * S], [0, 0.05 * S]
        ];
        const wingInnerPts = [
            [0, -0.06 * S], [0.09 * S, -0.02 * S], [0.15 * S, 0.05 * S],
            [0.09 * S, 0.06 * S], [0, 0.01 * S]
        ];
        for (const [idx, sx] of [-1, 1].entries()) {
            const sideTag = idx === 0 ? 'r' : 'l';
            const ptsUpper = sx > 0 ? wingOuterPts : wingOuterPts.map(([px, py]) => [-px, py]).reverse();
            const ptsLower = sx > 0 ? wingInnerPts : wingInnerPts.map(([px, py]) => [-px, py]).reverse();

            const wUpGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsUpper, 0.024 * S, 0.007 * S, {
                axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
            }), 0.15);
            const wUp = markNamedPart(makeMesh(`shield_wing_upper_${sideTag}`, wUpGeo, matTrim));
            wUp.position.set(sx * (L.w * 0.44), L.hTop * 0.60, L.zCoreCenter + 0.006 * S);
            animGroup.add(wUp);
            wUpGeo.dispose();

            const wLoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsLower, 0.020 * S, 0.006 * S, {
                axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
            }), 0.14);
            const wLo = makeMesh(`shield_wing_lower_${sideTag}`, wLoGeo, matPlate);
            wLo.position.set(sx * (L.w * 0.43), L.hTop * 0.46, L.zCoreCenter - 0.004 * S);
            animGroup.add(wLo);
            wLoGeo.dispose();
        }

        const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.10 * S], [-0.055 * S, 0.02 * S], [-0.032 * S, -0.02 * S],
            [0.032 * S, -0.02 * S], [0.055 * S, 0.02 * S]
        ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const crownMesh = markNamedPart(makeMesh('shield_crown_finial', crownGeo, matTrim));
        crownMesh.position.set(0, L.hTop + 0.012 * S, L.zCoreCenter);
        animGroup.add(crownMesh);
        crownGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, L.zFront + 0.044 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rRing, 0.008 * S, 8, 24);
        ringPivot.add(makeMesh('shield_relic_halo', haloGeo, matTrim));
        haloGeo.dispose();
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.14);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const stud = makeMesh(`shield_halo_stud_${i}`, studGeo, matGem, false);
            stud.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
            ringPivot.add(stud);
        }
        studGeo.dispose();

        const botRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
        const botRing = makeMesh('shield_bottom_ring', botRingGeo, matTrim);
        botRing.position.set(0, -L.hBot - 0.010 * S, L.zCoreCenter);
        animGroup.add(botRing);
        botRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.hBot - 0.018 * S, L.zCoreCenter], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 40], z: [-40, 40] }
        }));
        const tassel = makeSkinnedTube('shield_relic_tassel', [
            [0, 0, 0], [0.006 * S, -0.068 * S, -0.008 * S], [0.012 * S, -0.138 * S, -0.014 * S]
        ], [0.022 * S, 0.032 * S, 0.012 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Layer 5: Rear (-Z) Grip Bar at [0,0,0], Structural Braces, Arm Pad, Forearm Straps & Asymmetric Scroll
    const rearBraceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.h * 0.72, 0.014 * S, 0.005 * S, 2, 2.4));
    const rearBraceV = markNamedPart(makeMesh('shield_rear_brace_v', rearBraceVGeo, matSteel));
    rearBraceV.position.set(0, -L.h * 0.04, L.zRear - 0.003 * S);
    animGroup.add(rearBraceV);
    rearBraceVGeo.dispose();

    const rearBraceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.72, 0.048 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    const rearBraceH = makeMesh('shield_rear_brace_h', rearBraceHGeo, matSteel);
    rearBraceH.position.set(0, 0.0, L.zRear - 0.008 * S);
    animGroup.add(rearBraceH);
    rearBraceHGeo.dispose();

    const gripHalf = L.gripLen * 0.5;
    const gripLatheGeo = makeLatheProfile([
        [0, -gripHalf], [L.rGrip * 1.15, -gripHalf], [L.rGrip * 1.05, -gripHalf * 0.78],
        [L.rGrip, 0], [L.rGrip * 1.05, gripHalf * 0.78], [L.rGrip * 1.15, gripHalf], [0, gripHalf]
    ], 14);
    const gripBar = markNamedPart(makeMesh('shield_grip_bar', gripLatheGeo, matSteel));
    gripBar.position.set(0, 0, 0);
    animGroup.add(gripBar);
    gripLatheGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip, -gripHalf * 0.76, gripHalf * 0.76, {
        turns: 4.5, width: 0.018 * S, thickness: 0.004 * S, embed: 0.001 * S, profile: 'strap'
    });
    const gripWrap = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    gripWrap.position.set(0, 0, 0);
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const bracketLenZ = L.zRear + 0.016 * S;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, bracketLenZ, 0.007 * S, 2, 2.4));
    for (const [idx, sy] of [-1, 1].entries()) {
        const br = makeMesh(`shield_grip_bracket_${idx === 0 ? 'bot' : 'top'}`, bracketGeo, matTrim);
        br.position.set(0, sy * (gripHalf - 0.010 * S), bracketLenZ * 0.5);
        animGroup.add(br);
    }
    bracketGeo.dispose();

    const padX = -L.w * 0.23;
    const padGeo = makeRoundedBox(0.105 * S, 0.20 * S, 0.028 * S, 0.012 * S, 2, 2.2);
    const armPad = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matLeather));
    armPad.position.set(padX, -0.01 * S, L.zRear - 0.012 * S);
    animGroup.add(armPad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.4));
    for (const [idx, sy] of [-1, 1].entries()) {
        const strapY = sy * 0.062 * S;
        const strapGeo = makeTaperedTube([
            [padX - 0.055 * S, strapY, L.zRear + 0.012 * S],
            [padX - 0.050 * S, strapY, -0.018 * S],
            [padX, strapY, -0.034 * S],
            [padX + 0.050 * S, strapY, -0.018 * S],
            [padX + 0.055 * S, strapY, L.zRear + 0.012 * S]
        ], [0.015 * S, 0.016 * S, 0.016 * S, 0.016 * S, 0.015 * S], 14, 6, {
            profile: 'strap', aspect: 0.32, normalHint: [0, 1, 0]
        });
        const strap = markNamedPart(makeMesh(`shield_forearm_strap_${idx === 0 ? 'bot' : 'top'}`, strapGeo, matLeather));
        animGroup.add(strap);
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${idx === 0 ? 'bot' : 'top'}`, buckleGeo, matTrim);
        buckle.position.set(padX - 0.048 * S, strapY, -0.014 * S);
        buckle.rotation.y = -0.35;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Asymmetric Rear Relic Scroll Case (Hero Asymmetry on BACK 3/4)
    const scrollX = L.w * 0.18;
    const scrollY = -L.hBot * 0.34;
    const scrollLen = 0.135 * S;
    const scrollBodyGeo = makeLatheProfile([
        [0, -scrollLen * 0.5], [0.022 * S, -scrollLen * 0.5], [0.022 * S, scrollLen * 0.5], [0, scrollLen * 0.5]
    ], 10);
    scrollBodyGeo.rotateZ(Math.PI * 0.5);
    const scrollBody = makeMesh('shield_rear_scroll_case', scrollBodyGeo, matCloth);
    scrollBody.position.set(scrollX, scrollY, L.zRear - 0.016 * S);
    scrollBody.rotation.z = 0.22;
    animGroup.add(scrollBody);
    scrollBodyGeo.dispose();

    const scrollCapGeo = makeRoundedBox(0.020 * S, 0.052 * S, 0.052 * S, 0.008 * S, 2, 2.4);
    for (const [idx, sx] of [-1, 1].entries()) {
        const cap = makeMesh(`shield_scroll_cap_${idx === 0 ? 'r' : 'l'}`, scrollCapGeo, matTrim);
        cap.position.set(scrollX + sx * Math.cos(0.22) * scrollLen * 0.44, scrollY + sx * Math.sin(0.22) * scrollLen * 0.44, L.zRear - 0.016 * S);
        cap.rotation.z = 0.22;
        animGroup.add(cap);
    }
    scrollCapGeo.dispose();
    rivetGeo.dispose();

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.zFront + 0.068 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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